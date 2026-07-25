# Page Pulse ⚡

> **Tagline:** *"Know your website's health in seconds."*

Page Pulse is a full-stack, enterprise-grade website diagnostic application designed to analyze any public webpage in real-time. Inspired by the refined design systems of **Stripe**, **Linear**, **Vercel**, and **Raycast**, Page Pulse delivers real-time SEO metrics, performance latency tests, document structure parsing, image accessibility checks, and Open Graph metadata analysis.

---

## 🌟 Key Features

- **⚡ Instant Real-Time Audit**: Enter any public URL and receive a comprehensive health report in milliseconds.
- **🎯 Visual Health Score (0–100)**: Dynamic circular SVG progress ring calculating overall health based on weighted technical criteria (Speed, Title, Meta, H1 Tags, Alt Attributes).
- **📡 Radar Loading Scanner**: Custom radar sweep animation with step-by-step progress tracking and status messaging (`Fetching website...`, `Parsing HTML...`, `Checking images...`).
- **📊 7 Mandatory Core Metrics**:
  1. **HTTP Status Code** (e.g. `200 OK`)
  2. **Response Time / Latency** (in ms)
  3. **Page Title** (with character length check)
  4. **Meta Description** (with character length check)
  5. **H1 Heading Count**
  6. **Missing Alt Attributes** (ratio of missing vs total images)
  7. **Body Text Word Count**
- **✨ 9 Bonus Advanced Indicators**: Total Images, Internal Links, External Links, Open Graph tags (`og:title`, `og:image`), Canonical URL, Favicon detection, Charset, Language, Mobile Viewport meta.
- ** Checklist Recommendations**: Automatic prioritized insights categorized by SEO, Performance, Accessibility, and Social metadata.
- ** Recent Search History**: Remembers your last 5 searched URLs via LocalStorage with instant re-scan chips.
- ** Export Capabilities**: One-click **Copy JSON** and **Download Report** functionality.
- ** System Dark Mode**: Smooth dark/light mode toggle with persistent user preferences.
- ** Exception Handling**: Friendly error presentation with custom retry options and zero raw error leaks.
- ** Mandated Footer**: Contains exact link `"Built for Digital Heroes Training Task"` pointing to [https://digitalheroesco.com](https://digitalheroesco.com).

---

## 📐 Architecture & System Design

Page Pulse enforces a **layered, decoupled Service-Oriented Architecture (SOA)**. Route definitions contain zero inline business logic; instead, request control flows cleanly from controllers through dedicated service layers and utility modules.

```mermaid
graph TD
    Client[React + Vite Frontend] -->|POST /api/audit| Router[Express API Router]
    Router -->|Validate Payload| Middleware[UrlValidation Middleware]
    Middleware -->|Invoke| Controller[Audit Controller]
    Controller -->|Delegate| Service[Audit Service]
    Service -->|HTTP Request| TargetWebsite[Target Web Page]
    Service -->|Parse DOM| Cheerio Engine[Cheerio HTML Parser]
    Service -->|Score & Recs| Calculator[Score & Recommendation Utilities]
    Service -->|Return Audit Object| Client
```

---

## 📁 Folder Structure

```
page-pulse/
├── package.json                 # Monorepo setup scripts, concurrent runner & npm test launcher
├── README.md                    # Detailed documentation & design rationale
├── LOOM_SCRIPT.md               # Loom video recording script (Task B)
├── INTERVIEW_NOTES.md           # Comprehensive technical interview preparation guide (Task B)
├── server/                      # Express.js Backend Service
│   ├── package.json
│   ├── jest.config.js           # Jest configuration for Node.js test environment
│   ├── .env
│   ├── .env.example
│   ├── src/
│   │   ├── index.js             # Express app listener entry point
│   │   ├── app.js               # Express middleware setup & route mounting
│   │   ├── routes/
│   │   │   └── auditRoutes.js   # API endpoints definition (POST /api/audit)
│   │   ├── controllers/
│   │   │   └── auditController.js # Handles HTTP request/response validation
│   │   ├── services/
│   │   │   └── auditService.js  # Core web scraping, latency timing & DOM parsing
│   │   ├── middleware/
│   │   │   ├── validateUrl.js   # Payload sanitization & format validation
│   │   │   └── errorHandler.js  # Centralized error handler (no raw leaks)
│   │   └── utils/
│   │       ├── urlHelper.js     # URL normalization & link categorization
│   │       └── scoreCalculator.js # Weighted scoring algorithm & recommendations
│   └── tests/                   # Automated Test Suites (Jest + Supertest)
│       ├── auditApi.test.js     # Supertest integration tests (happy path, errors, parsing)
│       └── auditService.test.js # Isolated unit tests for service layer & utilities
└── client/                      # React + Vite Frontend
    ├── package.json
    ├── vite.config.js           # Configured with proxy to http://localhost:5000
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── index.css            # Tailwind directives, glassmorphism & gradients
        ├── main.jsx             # React DOM root entry
        ├── App.jsx              # Main app view container & state manager
        ├── services/
        │   └── api.js           # Axios API service client
        └── components/
            ├── BackgroundBlobs.jsx # Ambient gradient blobs & particles
            ├── Navbar.jsx          # Header with logo & dark mode toggle
            ├── Hero.jsx            # High-impact hero section with SVG graphics
            ├── AnalyzeCard.jsx     # Centered URL input card & sample chips
            ├── LoadingScanner.jsx  # Animated radar scanner & status steps
            ├── SummaryPanel.jsx    # SVG circular progress ring & score grade
            ├── StatCard.jsx        # Reusable metric card component
            ├── Recommendations.jsx # Interactive checklist with category filters
            ├── BonusMetrics.jsx    # Extra technical metrics grid
            ├── RecentSearches.jsx # LocalStorage recent audits bar
            ├── ExportActions.jsx   # Copy JSON & Download Report buttons
            ├── ErrorCard.jsx       # Error display card with retry option
            └── Footer.jsx          # Mandatory task footer link
```

---

## 🧪 Automated Testing (Jest + Supertest)

Page Pulse includes a test suite covering API integration endpoints and isolated service utilities.

### Run Tests
```bash
# Run all automated tests from the repository root
npm test
```

### Test Coverage Highlights
- **Integration Tests (`server/tests/auditApi.test.js`)**:
  - `POST /api/audit` Happy Path returns 200 OK and all required JSON properties.
  - Invalid URL formatting returns HTTP 400 error message.
  - Missing payload returns HTTP 400 validation error.
  - Non-HTML responses handle errors gracefully without server crash.
  - Network timeouts handle errors gracefully with friendly messaging.
  - HTML parsing fixtures verify exact Title, Meta Description, H1 Count, Word Count, and Missing Alt Images.
- **Unit Tests (`server/tests/auditService.test.js`)**:
  - Isolated testing for `auditWebsite`, `calculateHealthScore`, `generateRecommendations`, and `urlHelper`.

---

## 🔌 API Specification

### `POST /api/audit`

Analyzes the specified URL and returns a full diagnostic payload.

#### Request Body
```json
{
  "url": "https://vercel.com"
}
```

#### Response Body (200 OK)
```json
{
  "status": 200,
  "responseTime": 245,
  "title": "Vercel: Build and deploy the best web experiences",
  "metaDescription": "Vercel's frontend cloud gives developers the frameworks...",
  "h1Count": 1,
  "missingAltImages": 0,
  "wordCount": 1420,
  "totalImages": 12,
  "internalLinks": 48,
  "externalLinks": 6,
  "favicon": "https://vercel.com/favicon.ico",
  "language": "en",
  "canonical": "https://vercel.com",
  "ogTags": {
    "hasOgTags": true,
    "ogTitle": "Vercel: Build and deploy...",
    "ogDescription": "...",
    "ogImage": "..."
  },
  "charset": "UTF-8",
  "viewport": "width=device-width, initial-scale=1",
  "score": 96,
  "recommendations": [
    {
      "type": "success",
      "text": "Lightning-fast response speed (245 ms).",
      "category": "Performance"
    },
    {
      "type": "success",
      "text": "Optimal page title length (48 characters).",
      "category": "SEO"
    }
  ]
}
```

---

## 🎨 Design Decisions & Engineering Rationale

1. **Service-Oriented Architecture (SOA)**:
   - *Why*: Logic is isolated inside `services/auditService.js` and `utils/scoreCalculator.js`. Express routes only contain router configuration, making code unit-testable and maintainable.
2. **Framer Motion for Micro-Interactions**:
   - *Why*: Modern SaaS interfaces require fluid UI transitions. Framer Motion handles staggered card entries, circular SVG score fill animations, and smooth radar sweep sequences without layout shifts.
3. **TailwindCSS with Glassmorphism**:
   - *Why*: Using CSS backdrop filters (`backdrop-blur-xl`), subtle radial background gradients, and sleek border glows creates a premium aesthetic.
4. **Axios Timeout & User-Agent Spoofing**:
   - *Why*: Many modern websites reject default web scraping user-agents or block hanging connections. Axios is configured with a 12-second timeout and standard desktop headers to maximize scrape success rates.
5. **Graceful Degradation & Error Sanitization**:
   - *Why*: Raw backend errors are caught by centralized middleware (`middleware/errorHandler.js`) and translated into human-readable guidance, guaranteeing that end users are never exposed to raw stack traces.

---

## 🚀 Quick Setup & Installation

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Steps

1. **Install Dependencies**:
   Run from the repository root:
   ```bash
   npm run setup
   ```
   *This automatically installs dependencies in both `server/` and `client/`.*

2. **Start Development Environment**:
   Run from the repository root:
   ```bash
   npm run dev
   ```
   - **Frontend App**: `http://localhost:5173`
   - **Backend API**: `http://localhost:5000`

3. **Run Automated Test Suite**:
   ```bash
   npm test
   ```

---

## 🔮 Future Improvements

- **Redis Caching**: Cache audit results for identical URLs for 15 minutes to reduce server overhead and avoid rate limits.
- **Lighthouse Performance Integration**: Integrate Google PageSpeed Insights API for real Chrome User Experience (CrUX) metrics.
- **Automated Accessibility Scoring**: Integrate `axe-core` to perform full WCAG 2.1 compliance scans beyond alt attributes.
- **Performance Monitoring**: Allow registered users to schedule recurring audits with email/webhook alerts.

---

## 📜 Footer Verification

- **Task Text**: `"Built for Digital Heroes Training Task"`
- **Target URL**: [https://digitalheroesco.com](https://digitalheroesco.com)
