const axios = require('axios');
const cheerio = require('cheerio');
const { normalizeUrl, categorizeLink, resolveAbsoluteUrl } = require('../utils/urlHelper');
const { calculateHealthScore, generateRecommendations } = require('../utils/scoreCalculator');

/**
 * Service handling website fetching, HTML parsing, metric calculations, and score generation.
 * @param {string} targetUrl 
 * @returns {Promise<Object>}
 */
const auditWebsite = async (targetUrl) => {
  const normalizedUrl = normalizeUrl(targetUrl);
  const parsedUrl = new URL(normalizedUrl);
  const startTime = performance.now();

  let response;
  try {
    response = await axios.get(normalizedUrl, {
      timeout: 12000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 PagePulseBot/1.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      maxRedirects: 5,
      validateStatus: () => true // Handle 404/500 cleanly without throwing immediate network error if page returns HTML
    });
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw new Error(`Connection timed out after 12 seconds while requesting ${normalizedUrl}`);
    }
    if (error.code === 'ENOTFOUND') {
      throw new Error(`Domain not found. Please double-check the URL address.`);
    }
    throw new Error(`Failed to fetch website: ${error.message || 'Network error'}`);
  }

  const endTime = performance.now();
  const responseTime = Math.round(endTime - startTime);
  const statusCode = response ? (response.status || 200) : 500;
  const html = (response && typeof response.data === 'string') ? response.data : '';

  if (!html || html.trim().length === 0) {
    throw new Error('Received an empty HTML response from the server.');
  }

  const $ = cheerio.load(html);

  // 1. Page Title
  const title = $('title').first().text().trim() || 
                $('meta[property="og:title"]').attr('content')?.trim() || '';

  // 2. Meta Description
  const metaDescription = $('meta[name="description"]').attr('content')?.trim() ||
                           $('meta[property="og:description"]').attr('content')?.trim() || '';

  // 3. H1 Tag Count
  const h1Count = $('h1').length;

  // 4. Image Analysis
  const images = $('img');
  const totalImages = images.length;
  let missingAltImages = 0;
  images.each((_, el) => {
    const alt = $(el).attr('alt');
    if (alt === undefined || alt === null || alt.trim() === '') {
      missingAltImages++;
    }
  });

  // 5. Word Count (visible body text excluding scripts, styles, etc.)
  const cloneBody = $('body').clone();
  cloneBody.find('script, style, noscript, svg, header, footer, nav').remove();
  const bodyText = cloneBody.text().replace(/\s+/g, ' ').trim();
  const wordCount = bodyText ? bodyText.split(/\s+/).length : 0;

  // 6. Link Analysis (Internal vs External)
  let internalLinks = 0;
  let externalLinks = 0;
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    const type = categorizeLink(href, parsedUrl.hostname);
    if (type === 'internal') internalLinks++;
    if (type === 'external') externalLinks++;
  });

  // 7. Favicon Detection
  let faviconSrc = $('link[rel*="icon"]').first().attr('href') ||
                   $('link[rel="shortcut icon"]').first().attr('href') ||
                   $('link[rel="apple-touch-icon"]').first().attr('href') ||
                   '/favicon.ico';
  const favicon = resolveAbsoluteUrl(faviconSrc, normalizedUrl);

  // 8. Language
  const language = $('html').attr('lang')?.trim() || 
                   $('meta[http-equiv="content-language"]').attr('content')?.trim() || 'Not specified';

  // 9. Canonical URL
  const canonicalHref = $('link[rel="canonical"]').attr('href')?.trim() || null;
  const canonical = canonicalHref ? resolveAbsoluteUrl(canonicalHref, normalizedUrl) : null;

  // 10. Open Graph Meta Tags
  const ogTitle = $('meta[property="og:title"]').attr('content')?.trim() || null;
  const ogDescription = $('meta[property="og:description"]').attr('content')?.trim() || null;
  const ogImage = $('meta[property="og:image"]').attr('content')?.trim() || null;
  const ogType = $('meta[property="og:type"]').attr('content')?.trim() || null;
  const ogUrl = $('meta[property="og:url"]').attr('content')?.trim() || null;
  const hasOgTags = Boolean(ogTitle || ogDescription || ogImage);

  const ogTags = {
    hasOgTags,
    ogTitle,
    ogDescription,
    ogImage,
    ogType,
    ogUrl
  };

  // 11. Charset & Viewport (Bonus Metrics)
  const charset = $('meta[charset]').attr('charset')?.trim() || 
                  $('meta[http-equiv="Content-Type"]').attr('content')?.match(/charset=([^;]+)/i)?.[1] || 
                  'UTF-8';
  const viewport = $('meta[name="viewport"]').attr('content')?.trim() || null;

  // Partial metrics object for score calculation
  const rawMetrics = {
    status: statusCode,
    responseTime,
    title,
    metaDescription,
    h1Count,
    missingAltImages,
    wordCount,
    totalImages,
    internalLinks,
    externalLinks,
    favicon,
    language,
    canonical,
    ogTags,
    charset,
    viewport
  };

  // Calculate Health Score (0 - 100)
  const score = calculateHealthScore(rawMetrics);

  // Generate Recommendations
  const recommendations = generateRecommendations(rawMetrics);

  return {
    ...rawMetrics,
    score,
    recommendations
  };
};

module.exports = {
  auditWebsite
};
