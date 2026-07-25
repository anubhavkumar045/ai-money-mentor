const axios = require('axios');
const { auditWebsite } = require('../src/services/auditService');
const { calculateHealthScore, generateRecommendations } = require('../src/utils/scoreCalculator');
const { normalizeUrl, isValidUrlFormat, categorizeLink } = require('../src/utils/urlHelper');

jest.mock('axios');

describe('Service & Utility Layer Unit Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('URL Helper Utilities', () => {
    test('normalizeUrl prepends https:// if protocol is missing', () => {
      expect(normalizeUrl('vercel.com')).toBe('https://vercel.com/');
      expect(normalizeUrl('http://example.com')).toBe('http://example.com/');
    });

    test('isValidUrlFormat correctly validates URLs', () => {
      expect(isValidUrlFormat('https://openai.com')).toBe(true);
      expect(isValidUrlFormat('http://localhost:3000')).toBe(true);
      expect(isValidUrlFormat('invalid-string-no-domain')).toBe(false);
      expect(isValidUrlFormat('')).toBe(false);
    });

    test('categorizeLink correctly identifies internal vs external links', () => {
      expect(categorizeLink('/about', 'example.com')).toBe('internal');
      expect(categorizeLink('https://example.com/contact', 'example.com')).toBe('internal');
      expect(categorizeLink('https://google.com', 'example.com')).toBe('external');
      expect(categorizeLink('#section', 'example.com')).toBe('invalid');
    });
  });

  describe('Score Calculator & Recommendations Generator', () => {
    test('calculateHealthScore grants 100 for perfect webpage metrics', () => {
      const perfectMetrics = {
        responseTime: 200, // +20
        title: 'Optimal Title Length Here For Testing', // +20
        metaDescription: 'This meta description is well within the ideal length requirement of 50 to 160 characters.', // +20
        h1Count: 1, // +20
        totalImages: 5,
        missingAltImages: 0 // +20
      };

      const score = calculateHealthScore(perfectMetrics);
      expect(score).toBe(100);
    });

    test('calculateHealthScore deducts points for missing elements and slow response', () => {
      const poorMetrics = {
        responseTime: 3000, // 4 pts
        title: '', // 0 pts
        metaDescription: '', // 0 pts
        h1Count: 0, // 0 pts
        totalImages: 10,
        missingAltImages: 8 // 0 pts
      };

      const score = calculateHealthScore(poorMetrics);
      expect(score).toBeLessThan(40);
    });

    test('generateRecommendations categorizes insights properly', () => {
      const metrics = {
        responseTime: 350,
        title: 'Short',
        metaDescription: '',
        h1Count: 1,
        totalImages: 2,
        missingAltImages: 1,
        ogTags: { hasOgTags: false },
        viewport: 'width=device-width'
      };

      const recs = generateRecommendations(metrics);
      expect(Array.isArray(recs)).toBe(true);
      expect(recs.some(r => r.category === 'Performance' && r.type === 'success')).toBe(true);
      expect(recs.some(r => r.category === 'SEO' && r.type === 'warning')).toBe(true);
      expect(recs.some(r => r.category === 'Accessibility')).toBe(true);
    });
  });

  describe('auditWebsite Service Layer', () => {
    test('auditWebsite fetches HTML, calculates metrics and score without real network request', async () => {
      const sampleHtml = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <title>Unit Test Service Page Title</title>
            <meta name="description" content="This is a test description for unit test validation." />
            <meta property="og:title" content="Unit Test Service Page Title" />
          </head>
          <body>
            <h1>Single H1 Heading</h1>
            <p>Content text for word counting exercise in unit test.</p>
          </body>
        </html>
      `;

      axios.get.mockResolvedValueOnce({
        status: 200,
        data: sampleHtml
      });

      const result = await auditWebsite('https://unit-test-site.org');

      expect(axios.get).toHaveBeenCalledWith('https://unit-test-site.org/', expect.any(Object));
      expect(result.status).toBe(200);
      expect(result.title).toBe('Unit Test Service Page Title');
      expect(result.metaDescription).toBe('This is a test description for unit test validation.');
      expect(result.h1Count).toBe(1);
      expect(result.score).toBeGreaterThanOrEqual(60);
    });

    test('auditWebsite handles domain non-existent errors gracefully', async () => {
      const notFoundErr = new Error('getaddrinfo ENOTFOUND invalid-domain.test');
      notFoundErr.code = 'ENOTFOUND';

      axios.get.mockRejectedValueOnce(notFoundErr);

      await expect(auditWebsite('https://invalid-domain.test')).rejects.toThrow('Domain not found');
    });
  });
});
