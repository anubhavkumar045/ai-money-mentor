import React from 'react';
import { motion } from 'framer-motion';
import { History, Trash2, ArrowUpRight, Globe } from 'lucide-react';

export const RecentSearches = ({ searches = [], onSelectSearch, onClearHistory }) => {
  if (!searches || searches.length === 0) return null;

  return (
    <div class="w-full max-w-4xl mx-auto px-4 py-4">
      <div class="glass-panel rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        
        {/* Header */}
        <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <History class="w-4 h-4 text-indigo-500" />
          <span>Recent Audits ({searches.length}):</span>
        </div>

        {/* Search Chips */}
        <div class="flex flex-wrap items-center gap-2 flex-1">
          {searches.map((item, index) => {
            const urlString = typeof item === 'string' ? item : item.url;
            const scoreVal = typeof item === 'object' ? item.score : null;

            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectSearch(urlString)}
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm transition-all cursor-pointer truncate max-w-[200px]"
              >
                <Globe class="w-3 h-3 text-slate-400" />
                <span class="truncate">{urlString.replace(/^https?:\/\//, '')}</span>
                {scoreVal !== null && (
                  <span className={`px-1.5 py-0.2 text-[10px] font-bold rounded-md ${
                    scoreVal >= 80 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                    scoreVal >= 50 ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                    'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}>
                    {scoreVal}
                  </span>
                )}
                <ArrowUpRight class="w-3 h-3 text-slate-400" />
              </motion.button>
            );
          })}
        </div>

        {/* Clear Button */}
        {onClearHistory && (
          <button
            onClick={onClearHistory}
            class="text-xs text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 self-end sm:self-center"
            title="Clear search history"
          >
            <Trash2 class="w-3.5 h-3.5" />
            <span class="hidden md:inline">Clear</span>
          </button>
        )}

      </div>
    </div>
  );
};
