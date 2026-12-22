let fs = null;
let path = null;
try {
  fs = require('fs');
  path = require('path');
} catch {
  // Cloudflare Workers / non-fs runtime
}

function loadEnvFile() {
  if (!fs || !path || typeof __dirname === 'undefined') return;
  try {
    const envPath = path.join(__dirname, '..', '.env');
    if (!fs.existsSync(envPath)) return;
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && typeof process !== 'undefined' && process.env && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch {
    // ignore malformed .env or unsupported fs
  }
}

loadEnvFile();

function getApiConfig(overrideEnv) {
  const src = overrideEnv || (typeof process !== 'undefined' && process.env ? process.env : {});
  return {
    ebayClientId: String(src.EBAY_CLIENT_ID || src.ebayClientId || '').trim(),
    ebayClientSecret: String(src.EBAY_CLIENT_SECRET || src.ebayClientSecret || '').trim(),
    etsyApiKey: String(src.ETSY_API_KEY || src.etsyApiKey || '').trim(),
    etsySharedSecret: String(src.ETSY_SHARED_SECRET || src.etsySharedSecret || '').trim(),
    scraperApiKey: String(src.SCRAPER_API_KEY || src.scraperApiKey || '').trim(),
  };
}

module.exports = {
  loadEnvFile,
  getApiConfig,
};

