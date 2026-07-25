/**
 * Score Calculator & Recommendations Generator
 */

/**
 * Calculates page health score out of 100 based on standard SEO & performance benchmarks.
 * @param {Object} metrics 
 * @returns {number}
 */
const calculateHealthScore = (metrics) => {
  let score = 0;

  // 1. Response Time Score (+20 max)
  // < 500ms = 20 pts, < 1200ms = 14 pts, < 2500ms = 8 pts, >= 2500ms = 4 pts
  if (metrics.responseTime < 500) {
    score += 20;
  } else if (metrics.responseTime < 1200) {
    score += 14;
  } else if (metrics.responseTime < 2500) {
    score += 8;
  } else {
    score += 4;
  }

  // 2. Page Title Score (+20 max)
  // Present & ideal length (10-60 chars) = 20 pts, Present only = 10 pts, Missing = 0
  if (metrics.title && metrics.title.trim().length > 0) {
    const titleLen = metrics.title.trim().length;
    if (titleLen >= 10 && titleLen <= 60) {
      score += 20;
    } else {
      score += 12;
    }
  }

  // 3. Meta Description Score (+20 max)
  // Present & ideal length (50-160 chars) = 20 pts, Present only = 10 pts, Missing = 0
  if (metrics.metaDescription && metrics.metaDescription.trim().length > 0) {
    const descLen = metrics.metaDescription.trim().length;
    if (descLen >= 50 && descLen <= 160) {
      score += 20;
    } else {
      score += 12;
    }
  }

  // 4. Heading 1 (H1) Count Score (+20 max)
  // Exactly 1 H1 = 20 pts, > 1 H1 = 10 pts, 0 H1 = 0 pts
  if (metrics.h1Count === 1) {
    score += 20;
  } else if (metrics.h1Count > 1) {
    score += 10;
  }

  // 5. Image Alt Attributes (+20 max)
  // No missing alt images = 20 pts, > 0 missing = max(0, 20 - missingCount * 4)
  if (metrics.totalImages === 0) {
    score += 20;
  } else if (metrics.missingAltImages === 0) {
    score += 20;
  } else {
    const deduction = metrics.missingAltImages * 4;
    score += Math.max(0, 20 - deduction);
  }

  return Math.min(100, Math.max(0, Math.round(score)));
};

/**
 * Generates audit recommendations array based on evaluated page metrics.
 * @param {Object} metrics 
 * @returns {Array<{ type: 'success' | 'warning' | 'error', text: string, category: string }>}
 */
const generateRecommendations = (metrics) => {
  const recommendations = [];

  // Response Time
  if (metrics.responseTime < 500) {
    recommendations.push({
      type: 'success',
      text: `Lightning-fast response speed (${metrics.responseTime} ms).`,
      category: 'Performance'
    });
  } else if (metrics.responseTime < 1500) {
    recommendations.push({
      type: 'success',
      text: `Good server response time (${metrics.responseTime} ms).`,
      category: 'Performance'
    });
  } else {
    recommendations.push({
      type: 'warning',
      text: `Slow response time (${metrics.responseTime} ms). Consider using a CDN or caching.`,
      category: 'Performance'
    });
  }

  // Title Tag
  if (!metrics.title || metrics.title.trim() === '') {
    recommendations.push({
      type: 'error',
      text: 'Missing <title> tag. Search engines require title tags for indexing.',
      category: 'SEO'
    });
  } else {
    const titleLength = metrics.title.trim().length;
    if (titleLength >= 10 && titleLength <= 60) {
      recommendations.push({
        type: 'success',
        text: `Optimal page title length (${titleLength} characters).`,
        category: 'SEO'
      });
    } else if (titleLength < 10) {
      recommendations.push({
        type: 'warning',
        text: `Page title is too short (${titleLength} characters). Aim for 10–60 characters.`,
        category: 'SEO'
      });
    } else {
      recommendations.push({
        type: 'warning',
        text: `Page title is too long (${titleLength} characters). Search engines may truncate it.`,
        category: 'SEO'
      });
    }
  }

  // Meta Description
  if (!metrics.metaDescription || metrics.metaDescription.trim() === '') {
    recommendations.push({
      type: 'warning',
      text: 'Missing meta description tag. Adding one improves click-through rate in search results.',
      category: 'SEO'
    });
  } else {
    const descLength = metrics.metaDescription.trim().length;
    if (descLength >= 50 && descLength <= 160) {
      recommendations.push({
        type: 'success',
        text: `Meta description length is well-optimized (${descLength} characters).`,
        category: 'SEO'
      });
    } else {
      recommendations.push({
        type: 'warning',
        text: `Meta description length (${descLength} chars) should ideally be between 50–160 characters.`,
        category: 'SEO'
      });
    }
  }

  // Heading Structure
  if (metrics.h1Count === 1) {
    recommendations.push({
      type: 'success',
      text: 'Ideal <h1> tag structure (exactly 1 primary heading found).',
      category: 'Structure'
    });
  } else if (metrics.h1Count === 0) {
    recommendations.push({
      type: 'warning',
      text: 'No <h1> heading detected on the page. Use one primary <h1> tag for main content.',
      category: 'Structure'
    });
  } else {
    recommendations.push({
      type: 'warning',
      text: `Found ${metrics.h1Count} <h1> headings. Multiple <h1> tags can dilute SEO focus.`,
      category: 'Structure'
    });
  }

  // Image Alt Tags
  if (metrics.totalImages === 0) {
    recommendations.push({
      type: 'success',
      text: 'No image elements detected on page.',
      category: 'Accessibility'
    });
  } else if (metrics.missingAltImages === 0) {
    recommendations.push({
      type: 'success',
      text: `All ${metrics.totalImages} images have proper descriptive alt text.`,
      category: 'Accessibility'
    });
  } else {
    recommendations.push({
      type: 'warning',
      text: `${metrics.missingAltImages} out of ${metrics.totalImages} image(s) are missing alt attributes.`,
      category: 'Accessibility'
    });
  }

  // Open Graph & Viewport bonus checks
  if (metrics.ogTags && metrics.ogTags.hasOgTags) {
    recommendations.push({
      type: 'success',
      text: 'Open Graph social sharing metadata detected.',
      category: 'Social'
    });
  } else {
    recommendations.push({
      type: 'warning',
      text: 'Missing Open Graph meta tags (og:title, og:image) for rich social media sharing.',
      category: 'Social'
    });
  }

  if (metrics.viewport) {
    recommendations.push({
      type: 'success',
      text: 'Mobile viewport meta tag is present.',
      category: 'Mobile'
    });
  } else {
    recommendations.push({
      type: 'error',
      text: 'Missing mobile viewport meta tag. Page may not render properly on smartphones.',
      category: 'Mobile'
    });
  }

  return recommendations;
};

module.exports = {
  calculateHealthScore,
  generateRecommendations
};
