const request = require('supertest');
const axios = require('axios');
const app = require('../src/app');

// Mock Axios for isolated API testing
jest.mock('axios');

describe('POST /api/audit — Integration Test Suite', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // 1. Happy Path Test
  test('✓ Happy Path: returns 200 OK and all required assignment fields', async () => {
    const mockHtml = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <title>Page Pulse Test Landing Page</title>
          <meta name="description" content="A fast, automated website audit platform for instant health diagnostics." />
          <meta property="og:title" content="Page Pulse Test Landing Page" />
          <link rel="canonical" href="https://example.com/" />
          <link rel="icon" href="/favicon.ico" />
        </head>
        <body>
          <h1>Welcome to Page Pulse</h1>
          <p>Instant website health inspection and SEO analysis tool.</p>
          <img src="/logo.png" alt="Page Pulse Logo" />
          <a href="https://example.com/about">Internal Link</a>
          <a href="https://github.com">External Link</a>
        </body>
      </html>
    `;

    axios.get.mockResolvedValueOnce({
      status: 200,
      data: mockHtml
    });

    const response = await request(app)
      .post('/api/audit')
      .send({ url: 'https://example.com' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 200);
    expect(response.body).toHaveProperty('responseTime');
    expect(typeof response.body.responseTime).toBe('number');
    expect(response.body).toHaveProperty('title', 'Page Pulse Test Landing Page');
    expect(response.body).toHaveProperty('metaDescription', 'A fast, automated website audit platform for instant health diagnostics.');
    expect(response.body).toHaveProperty('h1Count', 1);
    expect(response.body).toHaveProperty('missingAltImages', 0);
    expect(response.body).toHaveProperty('wordCount');
    expect(response.body).toHaveProperty('totalImages', 1);
    expect(response.body).toHaveProperty('internalLinks', 1);
    expect(response.body).toHaveProperty('externalLinks', 1);
    expect(response.body).toHaveProperty('favicon');
    expect(response.body).toHaveProperty('language', 'en');
    expect(response.body).toHaveProperty('canonical');
    expect(response.body).toHaveProperty('ogTags');
    expect(response.body).toHaveProperty('recommendations');
    expect(Array.isArray(response.body.recommendations)).toBe(true);
    expect(response.body).toHaveProperty('score');
    expect(typeof response.body.score).toBe('number');
  });

  // 2. Invalid URL Format Test
  test('✓ Invalid URL: returns HTTP 400 with a readable error message', async () => {
    const response = await request(app)
      .post('/api/audit')
      .send({ url: 'not-a-valid-url-format-!!!' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid URL Format');
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('invalid');
  });

  // 3. Missing URL Payload Test
  test('✓ Missing URL: returns HTTP 400 validation error', async () => {
    const response = await request(app)
      .post('/api/audit')
      .send({});

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'URL is required');
    expect(response.body).toHaveProperty('message');
  });

  // 4. Non-HTML Response Handling Test
  test('✓ Non-HTML Response: returns proper error without crashing server', async () => {
    axios.get.mockResolvedValueOnce({
      status: 200,
      data: '' // Empty response data
    });

    const response = await request(app)
      .post('/api/audit')
      .send({ url: 'https://example.com/empty' });

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty('error', 'Audit Failed');
    expect(response.body.message).toContain('empty HTML response');
  });

  // 5. Timeout Handling Test
  test('✓ Timeout: handles network timeout gracefully', async () => {
    const timeoutError = new Error('timeout of 12000ms exceeded');
    timeoutError.code = 'ECONNABORTED';

    axios.get.mockRejectedValueOnce(timeoutError);

    const response = await request(app)
      .post('/api/audit')
      .send({ url: 'https://slow-responding-website.com' });

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty('error', 'Audit Failed');
    expect(response.body.message).toContain('took too long to respond');
  });

  // 6. HTML Parsing Verification Test
  test('✓ HTML Parsing: accurately parses Title, Meta Description, H1 Count, Word Count, and Missing Alt Images', async () => {
    const mockFixtureHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Parsed Test Title</title>
          <meta name="description" content="Detailed meta description content for automated audit verification test suite." />
        </head>
        <body>
          <h1>First Main Heading</h1>
          <h1>Second Main Heading</h1>
          <p>The quick brown fox jumps over the lazy dog.</p>
          <img src="img1.jpg" alt="Valid Description" />
          <img src="img2.jpg" alt="" />
          <img src="img3.jpg" />
        </body>
      </html>
    `;

    axios.get.mockResolvedValueOnce({
      status: 200,
      data: mockFixtureHtml
    });

    const response = await request(app)
      .post('/api/audit')
      .send({ url: 'https://fixture-test.com' });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe('Parsed Test Title');
    expect(response.body.metaDescription).toBe('Detailed meta description content for automated audit verification test suite.');
    expect(response.body.h1Count).toBe(2);
    expect(response.body.totalImages).toBe(3);
    expect(response.body.missingAltImages).toBe(2); // img2 (empty alt) + img3 (no alt)
    expect(response.body.wordCount).toBeGreaterThan(5);
  });
});
