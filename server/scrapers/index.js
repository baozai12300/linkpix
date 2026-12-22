const { fetchWithBrowser, isBrowserAvailable } = require('./browserFetcher');
const core = require('./core');

const localBrowserProvider = {
  isAvailable: () => isBrowserAvailable(),
  fetchHtml: (url) => fetchWithBrowser(url),
};

function scrapeProduct(rawUrl, options = {}) {
  return core.scrapeProduct(rawUrl, {
    browserProvider: localBrowserProvider,
    ...options,
  });
}

function scrapeBatch(urls, options = {}) {
  return core.scrapeBatch(urls, {
    browserProvider: localBrowserProvider,
    ...options,
  });
}

module.exports = {
  scrapeProduct,
  scrapeBatch,
  scrapeShopifyStore: core.scrapeShopifyStore,
  parseImportedHtml: core.parseImportedHtml,
};
