import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, ListChecks, Sparkles } from 'lucide-react';

export const Recommendations = ({ recommendations = [] }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'SEO', 'Performance', 'Accessibility', 'Structure', 'Social', 'Mobile'];

  const filteredRecs = activeCategory === 'All'
    ? recommendations
    : recommendations.filter((r) => r.category === activeCategory);

  const successCount = recommendations.filter((r) => r.type === 'success').length;
  const warningCount = recommendations.filter((r) => r.type === 'warning').length;
  const errorCount = recommendations.filter((r) => r.type === 'error').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6"
    >
      {/* Header & Badges */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="p-2.5 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/25">
            <ListChecks class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              Audit Insights & Actionable Checklist
            </h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Automated audit recommendations categorized by technical priority
            </p>
          </div>
        </div>

        {/* Counter Pills */}
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
            <CheckCircle2 class="w-3.5 h-3.5" />
            {successCount} Passed
          </span>
          {warningCount > 0 && (
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
              <AlertTriangle class="w-3.5 h-3.5" />
              {warningCount} Warnings
            </span>
          )}
          {errorCount > 0 && (
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1">
              <XCircle class="w-3.5 h-3.5" />
              {errorCount} Issues
            </span>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div class="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200/80 dark:border-slate-800/80">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            class={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Checklist Grid */}
      <div class="space-y-3">
        {filteredRecs.length === 0 ? (
          <div class="py-8 text-center text-slate-500 dark:text-slate-400 text-sm">
            No recommendations found for category "{activeCategory}".
          </div>
        ) : (
          filteredRecs.map((rec, index) => {
            const isSuccess = rec.type === 'success';
            const isWarning = rec.type === 'warning';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                class={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all ${
                  isSuccess
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-900/40'
                    : isWarning
                    ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-900/40'
                    : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200/60 dark:border-rose-900/40'
                }`}
              >
                <div class="mt-0.5 flex-shrink-0">
                  {isSuccess ? (
                    <CheckCircle2 class="w-5 h-5 text-emerald-500" />
                  ) : isWarning ? (
                    <AlertTriangle class="w-5 h-5 text-amber-500" />
                  ) : (
                    <XCircle class="w-5 h-5 text-rose-500" />
                  )}
                </div>

                <div class="flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {rec.text}
                    </p>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {rec.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};
