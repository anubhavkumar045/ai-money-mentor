import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Gauge, 
  FileText, 
  Search, 
  Layers, 
  Image as ImageIcon, 
  AlignLeft,
  CheckCircle2,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

import { BackgroundBlobs } from './components/BackgroundBlobs';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AnalyzeCard } from './components/AnalyzeCard';
import { LoadingScanner } from './components/LoadingScanner';
import { SummaryPanel } from './components/SummaryPanel';
import { StatCard } from './components/StatCard';
import { Recommendations } from './components/Recommendations';
import { BonusMetrics } from './components/BonusMetrics';
import { RecentSearches } from './components/RecentSearches';
import { ExportActions } from './components/ExportActions';
import { ErrorCard } from './components/ErrorCard';
import { Footer } from './components/Footer';

import { auditWebsite } from './services/api';

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pagepulse_theme');
    if (saved !== null) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Audit Form & Data State
  const [urlInput, setUrlInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [auditData, setAuditData] = useState(null);
  const [error, setError] = useState(null);
  const [analyzedUrl, setAnalyzedUrl] = useState('');

  // LocalStorage Recent Searches
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem('pagepulse_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  // Sync Dark Mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pagepulse_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pagepulse_theme', 'light');
    }
  }, [darkMode]);

  // Handle Audit Trigger
  const handleAnalyze = async (urlToAnalyze) => {
    const targetUrl = urlToAnalyze || urlInput;
    if (!targetUrl || !targetUrl.trim()) return;

    setIsLoading(true);
    setError(null);
    setAuditData(null);
    setAnalyzedUrl(targetUrl);

    try {
      const data = await auditWebsite(targetUrl);
      setAuditData(data);

      // Save to recent searches (keep last 5 unique)
      const newItem = { url: targetUrl, score: data.score, timestamp: Date.now() };
      setRecentSearches((prev) => {
        const filtered = prev.filter((item) => (typeof item === 'string' ? item : item.url) !== targetUrl);
        const updated = [newItem, ...filtered].slice(0, 5);
        try {
          localStorage.setItem('pagepulse_recent_searches', JSON.stringify(updated));
        } catch (e) {
          console.error('Failed to save to localStorage:', e);
        }
        return updated;
      });

      // Smooth scroll to results
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 200);

    } catch (err) {
      setError(err.message || 'Failed to complete website audit.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setRecentSearches([]);
    localStorage.removeItem('pagepulse_recent_searches');
  };

  const handleHeroCtaClick = () => {
    const cardEl = document.getElementById('analyze-section');
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div class="relative min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Background Glows & Particles */}
      <BackgroundBlobs />

      {/* Navigation Header */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content Container */}
      <main class="relative z-10 space-y-8">
        
        {/* Landing Hero Section */}
        <Hero onCtaClick={handleHeroCtaClick} />

        {/* Analyze Input Card */}
        <AnalyzeCard
          urlInput={urlInput}
          setUrlInput={setUrlInput}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
          inputRef={inputRef}
        />

        {/* Recent Searches History Bar */}
        <RecentSearches
          searches={recentSearches}
          onSelectSearch={(url) => {
            setUrlInput(url);
            handleAnalyze(url);
          }}
          onClearHistory={handleClearHistory}
        />

        {/* Loading Scanner Experience */}
        <AnimatePresence>
          {isLoading && <LoadingScanner key="loader" />}
        </AnimatePresence>

        {/* Error Presentation */}
        <AnimatePresence>
          {error && !isLoading && (
            <ErrorCard
              key="error"
              errorMessage={error}
              onRetry={() => handleAnalyze(analyzedUrl)}
            />
          )}
        </AnimatePresence>

        {/* Audit Results Dashboard */}
        <AnimatePresence>
          {auditData && !isLoading && !error && (
            <section ref={resultsRef} class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20">
              
              {/* Export JSON & Download Report Bar */}
              <ExportActions auditData={auditData} targetUrl={analyzedUrl} />

              {/* Summary Panel & Score Ring */}
              <SummaryPanel score={auditData.score} targetUrl={analyzedUrl} />

              {/* Main Required Metric Cards Grid */}
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Key Performance & Content Indicators
                  </h3>
                  <span class="text-xs font-mono text-slate-400">7 Core Metrics</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <StatCard
                    icon={Activity}
                    label="HTTP Status"
                    value={auditData.status ? `${auditData.status} OK` : '200 OK'}
                    description="Server HTTP status code response."
                    colorTheme={auditData.status === 200 ? 'emerald' : 'amber'}
                    delay={0.05}
                  />

                  <StatCard
                    icon={Gauge}
                    label="Response Time"
                    value={`${auditData.responseTime} ms`}
                    description={
                      auditData.responseTime < 500
                        ? 'Fast response speed.'
                        : 'Server latency recorded.'
                    }
                    colorTheme={auditData.responseTime < 500 ? 'emerald' : auditData.responseTime < 1500 ? 'blue' : 'amber'}
                    delay={0.1}
                  />

                  <StatCard
                    icon={FileText}
                    label="Page Title"
                    value={auditData.title || 'Missing Title Tag'}
                    description={`Length: ${auditData.title ? auditData.title.length : 0} characters.`}
                    colorTheme={auditData.title ? 'indigo' : 'rose'}
                    delay={0.15}
                  />

                  <StatCard
                    icon={Search}
                    label="Meta Description"
                    value={auditData.metaDescription || 'Missing Meta Description'}
                    description={`Length: ${auditData.metaDescription ? auditData.metaDescription.length : 0} characters.`}
                    colorTheme={auditData.metaDescription ? 'purple' : 'rose'}
                    delay={0.2}
                  />

                  <StatCard
                    icon={Layers}
                    label="H1 Heading Count"
                    value={`${auditData.h1Count} ${auditData.h1Count === 1 ? 'Heading' : 'Headings'}`}
                    description={
                      auditData.h1Count === 1
                        ? 'Optimal single H1 tag structure.'
                        : auditData.h1Count === 0
                        ? 'Missing primary H1 tag.'
                        : 'Multiple H1 tags found.'
                    }
                    colorTheme={auditData.h1Count === 1 ? 'emerald' : 'amber'}
                    delay={0.25}
                  />

                  <StatCard
                    icon={ImageIcon}
                    label="Missing Alt Images"
                    value={`${auditData.missingAltImages} / ${auditData.totalImages}`}
                    description={
                      auditData.missingAltImages === 0
                        ? 'All images have alt tags.'
                        : `${auditData.missingAltImages} image(s) missing alt text.`
                    }
                    colorTheme={auditData.missingAltImages === 0 ? 'emerald' : 'rose'}
                    delay={0.3}
                  />

                  <StatCard
                    icon={AlignLeft}
                    label="Body Word Count"
                    value={`${auditData.wordCount.toLocaleString()} Words`}
                    description="Total extracted textual content in body."
                    colorTheme="cyan"
                    delay={0.35}
                  />

                  {/* Summary Metric Pill */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    class="glass-card rounded-2xl p-5 border border-indigo-200/80 dark:border-indigo-800/60 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent flex flex-col justify-between"
                  >
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">
                        Overall Score
                      </span>
                      <CheckCircle2 class="w-5 h-5 text-indigo-500" />
                    </div>
                    <div class="my-2">
                      <span class="text-3xl font-extrabold text-slate-900 dark:text-white">
                        {auditData.score}
                      </span>
                      <span class="text-xs text-slate-400"> / 100</span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400">
                      Calculated from 5 core weighted algorithms
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bonus Insights & Recommendations Checklist */}
              <Recommendations recommendations={auditData.recommendations} />

              {/* Extra Metrics Deep Technical Grid */}
              <BonusMetrics data={auditData} />

            </section>
          )}
        </AnimatePresence>

      </main>

      {/* Mandatory Footer */}
      <Footer />

    </div>
  );
}
