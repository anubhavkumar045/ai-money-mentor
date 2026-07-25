import React from 'react';
import { motion } from 'framer-motion';
import { Search, Globe, Sparkles, X, ArrowRight } from 'lucide-react';

export const AnalyzeCard = ({ urlInput, setUrlInput, onAnalyze, isLoading, inputRef }) => {
  const sampleUrls = [
    'https://vercel.com',
    'https://openai.com',
    'https://github.com'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (urlInput.trim() && !isLoading) {
      onAnalyze(urlInput.trim());
    }
  };

  const handleChipClick = (sampleUrl) => {
    setUrlInput(sampleUrl);
    if (inputRef && inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div id="analyze-section" class="w-full max-w-4xl mx-auto px-4 py-6 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        class="relative glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl overflow-hidden"
      >
        {/* Subtle inner background accent */}
        <div class="absolute -right-20 -top-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div class="absolute -left-20 -bottom-20 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div class="relative z-10 space-y-6">
          <div class="text-center space-y-2">
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Enter Webpage Address
            </h2>
            <p class="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
              Input any public URL to initiate real-time HTML parsing & SEO metrics extraction
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} class="space-y-4">
            <div class="relative flex flex-col sm:flex-row items-center gap-3">
              <div class="relative w-full flex-1">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Globe class="w-5 h-5 text-indigo-500" />
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com"
                  disabled={isLoading}
                  required
                  class="w-full pl-12 pr-10 py-4 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-base shadow-inner transition-all disabled:opacity-50"
                />

                {urlInput && !isLoading && (
                  <button
                    type="button"
                    onClick={() => setUrlInput('')}
                    class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X class="w-4 h-4" />
                  </button>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading || !urlInput.trim()}
                class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <span>Analyze</span>
                <ArrowRight class="w-5 h-5" />
              </motion.button>
            </div>
          </form>

          {/* Sample URL Chips */}
          <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles class="w-3.5 h-3.5 text-amber-500" />
              <span>Sample URLs:</span>
            </span>
            {sampleUrls.map((sampleUrl) => (
              <motion.button
                key={sampleUrl}
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleChipClick(sampleUrl)}
                disabled={isLoading}
                class="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all cursor-pointer"
              >
                {sampleUrl}
              </motion.button>
            ))}
          </div>

        </div>
      </motion.div>
    </div>
  );
};
