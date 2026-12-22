import { zipSync } from 'fflate';
import core from '../server/scrapers/core.js';
import httpFetcher from '../server/scrapers/httpFetcher.js';
import imageUtils from '../server/scrapers/imageUtils.js';
import ebayApi from '../server/scrapers/parsers/ebayApi.js';
import etsyApi from '../server/scrapers/parsers/etsyApi.js';

const { scrapeProduct, scrapeBatch, scrapeShopifyStore, parseImportedHtml } = core;
const { fetchImageResponse, fetchImageBytes } = httpFetcher;
const { getExtensionFromUrlOrMime, isSafeHttpUrl } = imageUtils;
const { isEbayApiConfigured } = ebayApi;
const { isEtsyApiConfigured } = etsyApi;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function sanitizeFileName(name, fallback = 'product_images') {
  const cleaned = String(name || '')
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, ' ')
    .replace(/\s+/g, '_')
    .trim()
    .slice(0, 60);
  return cleaned || fallback;
}

function extractApiConfig(env) {
  return {
    ebayClientId: String(env?.EBAY_CLIENT_ID || '').trim(),
    ebayClientSecret: String(env?.EBAY_CLIENT_SECRET || '').trim(),
    etsyApiKey: String(env?.ETSY_API_KEY || '').trim(),
    etsySharedSecret: String(env?.ETSY_SHARED_SECRET || '').trim(),
  };
}

function createCloudflareBrowserProvider(env) {
  const binding = env?.BROWSER;
  if (!binding || typeof binding.quickAction !== 'function') {
    return null;
  }

  return {
    isAvailable: () => true,
    fetchHtml: async (targetUrl) => {
      if (!isSafeHttpUrl(targetUrl)) {
        throw new Error('不允许访问该链接地址');
      }
      const response = await binding.quickAction('content', {
        url: targetUrl,
        gotoOptions: {
          waitUntil: 'networkidle2',
          timeout: 25000,
        },
      });
      if (!response.ok) {
        const detail = (await response.text().catch(() => '')).slice(0, 200);
        throw new Error(`云端浏览器渲染失败 (HTTP ${response.status})${detail ? `: ${detail}` : ''}`);
      }
      const data = await response.json();
      if (!data?.success || typeof data.result !== 'string') {
        throw new Error('云端浏览器未返回有效页面内容');
      }
      return {
        html: data.result,
        finalUrl: targetUrl,
        runtimeData: null,
      };
    },
  };
}

async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return new Response('Not Found', { status: 404 });
    }

    const apiConfig = extractApiConfig(env);
    const browserProvider = createCloudflareBrowserProvider(env);

    // GET /api/health
    if (pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        ok: true,
        runtime: 'cloudflare-workers',
        browserAvailable: Boolean(browserProvider),
        browserName: browserProvider ? 'Cloudflare Browser Run' : null,
        ebayApiReady: isEbayApiConfigured(apiConfig),
        etsyApiReady: isEtsyApiConfigured(apiConfig),
      });
    }

    // POST /api/parse-html
    if (pathname === '/api/parse-html' && request.method === 'POST') {
      try {
        const { html, url: pageUrl = '', includeDetails = true } = await readJsonBody(request);
        const result = await parseImportedHtml(html, pageUrl, { includeDetails });
        return jsonResponse({ ok: true, data: result });
      } catch (err) {
        return jsonResponse({ ok: false, error: err?.message || '网页导入解析失败' }, 400);
      }
    }

    // POST /api/scrape
    if (pathname === '/api/scrape' && request.method === 'POST') {
      try {
        const { url: targetUrl, mode = 'auto', includeDetails = true } = await readJsonBody(request);
        const result = await scrapeProduct(targetUrl, {
          mode,
          includeDetails,
          apiConfig,
          browserProvider,
        });
        return jsonResponse({ ok: true, data: result });
      } catch (err) {
        return jsonResponse({ ok: false, error: err?.message || '采集失败，请检查链接是否有效' }, 400);
      }
    }

    // POST /api/scrape-batch
    if (pathname === '/api/scrape-batch' && request.method === 'POST') {
      try {
        const { urls, mode = 'auto', includeDetails = true } = await readJsonBody(request);
        if (!Array.isArray(urls) || urls.length === 0) {
          return jsonResponse({ ok: false, error: '请至少输入一个商品链接' }, 400);
        }
        const results = await scrapeBatch(urls, {
          mode,
          includeDetails,
          apiConfig,
          browserProvider,
        });
        return jsonResponse({ ok: true, results });
      } catch (err) {
        return jsonResponse({ ok: false, error: err?.message || '批量采集失败' }, 400);
      }
    }

    // POST /api/scrape-store
    if (pathname === '/api/scrape-store' && request.method === 'POST') {
      try {
        const { url: storeUrl, limit = 30 } = await readJsonBody(request);
        const result = await scrapeShopifyStore(storeUrl, limit);
        return jsonResponse({ ok: true, data: result });
      } catch (err) {
        return jsonResponse({ ok: false, error: err?.message || '整店采集失败' }, 400);
      }
    }

    // GET /api/proxy-image (streamed directly to avoid buffering images in Worker RAM)
    if (pathname === '/api/proxy-image' && request.method === 'GET') {
      const target = url.searchParams.get('url');
      const referer = url.searchParams.get('referer') || '';
      if (!target || !isSafeHttpUrl(target)) {
        return new Response('Invalid image URL', { status: 400 });
      }
      try {
        const { response: upstream, contentType } = await fetchImageResponse(target, referer || undefined);
        return new Response(upstream.body, {
          status: 200,
          headers: {
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=3600',
          },
        });
      } catch (err) {
        return new Response(err?.message || 'Failed to load image', { status: 502 });
      }
    }

    // POST /api/download-zip (Store mode level=0: images are already compressed, minimal CPU)
    if (pathname === '/api/download-zip' && request.method === 'POST') {
      const { title = 'product_images', images = [], referer = '' } = await readJsonBody(request);
      if (!Array.isArray(images) || images.length === 0) {
        return jsonResponse({ ok: false, error: '请选择至少一张图片' }, 400);
      }

      const safeTitle = sanitizeFileName(title, 'product_images');
      const encodedFileName = encodeURIComponent(`${safeTitle}.zip`);
      const limited = images.slice(0, 50);
      const concurrency = 5;
      let cursor = 0;
      const downloaded = new Array(limited.length);

      async function downloadWorker() {
        while (cursor < limited.length) {
          const idx = cursor++;
          const item = limited[idx];
          const imgUrl = typeof item === 'string' ? item : item?.url;
          if (!imgUrl || !isSafeHttpUrl(imgUrl)) continue;
          try {
            const { bytes, contentType } = await fetchImageBytes(imgUrl, referer || undefined);
            const ext = getExtensionFromUrlOrMime(imgUrl, contentType);
            const cat = typeof item === 'object' && item.category ? item.category : 'img';
            const variantPart =
              typeof item === 'object' && item.variant
                ? '_' + sanitizeFileName(item.variant, '').slice(0, 20)
                : '';
            const pad = String(idx + 1).padStart(2, '0');
            downloaded[idx] = {
              name: `${pad}_${cat}${variantPart}.${ext}`,
              bytes,
            };
          } catch {
            // Skip failed individual images so the zip still succeeds
          }
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, limited.length) }, downloadWorker));

      const entries = {};
      for (const file of downloaded) {
        if (file && file.bytes) {
          entries[file.name] = file.bytes;
        }
      }

      if (Object.keys(entries).length === 0) {
        return jsonResponse({ ok: false, error: '所选图片均下载失败，请稍后重试' }, 502);
      }

      const zipBytes = zipSync(entries, { level: 0 });
      return new Response(zipBytes, {
        status: 200,
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="product_images.zip"; filename*=UTF-8''${encodedFileName}`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return jsonResponse({ ok: false, error: 'Not Found' }, 404);
  },
};
