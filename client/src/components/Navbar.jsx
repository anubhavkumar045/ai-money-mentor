import React from 'react';
import { Activity, Sun, Moon, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <header class="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div class="flex items-center gap-3">
          <div class="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
            <Activity class="w-5 h-5 text-white" />
            <span class="absolute -top-1 -right-1 flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-bold text-xl tracking-tight text-slate-900 dark:text-white font-sans">
                Page<span class="text-indigo-600 dark:text-indigo-400">Pulse</span>
              </span>
              <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                v1.0
              </span>
            </div>
            <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
              Know your website's health in seconds
            </p>
          </div>
        </div>

        {/* Actions & Theme Toggle */}
        <div class="flex items-center gap-3">
          <div class="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-medium border border-slate-200 dark:border-slate-800">
            <ShieldCheck class="w-3.5 h-3.5 text-emerald-500" />
            <span>Instant SEO Audit Engine</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDarkMode(!darkMode)}
            class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun class="w-4 h-4 text-amber-400" />
            ) : (
              <Moon class="w-4 h-4 text-slate-700" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
