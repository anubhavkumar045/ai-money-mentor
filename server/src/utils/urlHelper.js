/**
 * URL Helper Utilities
 */

/**
 * Normalizes input URL string to standard format with protocol.
 * @param {string} rawUrl 
 * @returns {string}
 */
const normalizeUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  let trimmed = rawUrl.trim();
  
  // If protocol missing, prepend https://
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.href;
  } catch {
    return trimmed;
  }
};

/**
 * Validates whether string is a valid HTTP/HTTPS URL format.
 * @param {string} rawUrl 
 * @returns {boolean}
 */
const isValidUrlFormat = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.includes(' ') || trimmed.length < 3) return false;

  let urlWithProto = trimmed;
  if (!/^https?:\/\//i.test(trimmed)) {
    urlWithProto = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(urlWithProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname;
    if (!host) return false;

    const isLocalhost = host === 'localhost' || host === '127.0.0.1';
    const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
    const hasDomainDot = host.includes('.') && host.split('.').every(part => part.length > 0);

    return isLocalhost || isIp || hasDomainDot;
  } catch {
    return false;
  }
};

/**
 * Categorizes anchor tag href into internal vs external link based on base hostname.
 * @param {string} href 
 * @param {string} baseHostname 
 * @returns {'internal' | 'external' | 'invalid'}
 */
const categorizeLink = (href, baseHostname) => {
  if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return 'invalid';
  }

  try {
    const resolvedUrl = new URL(href, `https://${baseHostname}`);
    const linkHost = resolvedUrl.hostname.toLowerCase().replace(/^www\./, '');
    const cleanBaseHost = baseHostname.toLowerCase().replace(/^www\./, '');

    if (linkHost === cleanBaseHost || linkHost.endsWith(`.${cleanBaseHost}`)) {
      return 'internal';
    } else {
      return 'external';
    }
  } catch {
    return 'invalid';
  }
};

/**
 * Resolves relative image/favicon sources to full absolute URLs.
 * @param {string} src 
 * @param {string} baseUrl 
 * @returns {string}
 */
const resolveAbsoluteUrl = (src, baseUrl) => {
  if (!src) return '';
  try {
    return new URL(src, baseUrl).href;
  } catch {
    return src;
  }
};

module.exports = {
  normalizeUrl,
  isValidUrlFormat,
  categorizeLink,
  resolveAbsoluteUrl
};
