import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Zap, Gauge, CheckCircle2, ShieldAlert, Search, Globe, Activity, Cpu } from 'lucide-react';

export const Hero = ({ onCtaClick }) => {
  return (
    <section class="relative pt-12 pb-8 md:pt-20 md:pb-16 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Hero Copy & CTA */}
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider"
            >
              <Zap class="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              <span>Real-Time Web Scraper & Diagnostics</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              Instant Website <br class="hidden sm:inline" />
              <span class="text-gradient">Health Checker</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              class="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Analyze any webpage and instantly discover SEO issues, performance insights, and accessibility improvements.
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              class="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCtaClick}
                class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Analyze Website</span>
                <ArrowDown class="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </motion.button>

              <div class="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span class="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>No registration required</span>
              </div>
            </motion.div>

            {/* Micro Feature Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              class="pt-6 grid grid-cols-3 gap-3 border-t border-slate-200/80 dark:border-slate-800/80 max-w-lg mx-auto lg:mx-0"
            >
              <div class="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <CheckCircle2 class="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>SEO Tags</span>
              </div>
              <div class="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Gauge class="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>Latency Test</span>
              </div>
              <div class="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <ShieldAlert class="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Alt Auditing</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Animated Graphic Illustration */}
          <div class="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              class="relative w-full max-w-lg"
            >
              {/* Glow backdrop */}
              <div class="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-500 opacity-30 blur-xl animate-glow-pulse" />

              {/* Animated Browser Window SVG / Graphics Frame */}
              <div class="relative glass-card rounded-2xl p-4 sm:p-6 overflow-hidden border border-slate-200/90 dark:border-slate-800/90">
                
                {/* Browser Address Bar Header */}
                <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
                  <div class="flex items-center gap-1.5">
                    <div class="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <div class="flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-900 text-[11px] font-mono text-slate-500 dark:text-slate-400 w-3/5 truncate">
                    <Globe class="w-3 h-3 text-indigo-500" />
                    <span>https://pagepulse.dev</span>
                  </div>
                  <Activity class="w-4 h-4 text-slate-400" />
                </div>

                {/* Animated Inner Mock Dashboard Layout */}
                <div class="space-y-4">
                  
                  {/* Floating Gauge & Health Score Badge */}
                  <div class="grid grid-cols-2 gap-3">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      class="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/60"
                    >
                      <div class="flex items-center justify-between text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                        <span>Speed Index</span>
                        <Zap class="w-3.5 h-3.5" />
                      </div>
                      <div class="mt-2 flex items-baseline gap-1">
                        <span class="text-2xl font-bold text-slate-900 dark:text-white">240</span>
                        <span class="text-xs text-slate-500">ms</span>
                      </div>
                      <div class="mt-2 w-full bg-indigo-200 dark:bg-indigo-900 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          animate={{ width: ['40%', '90%', '75%'] }}
                          transition={{ duration: 5, repeat: Infinity }}
                          class="bg-indigo-600 h-full rounded-full"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                      class="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60"
                    >
                      <div class="flex items-center justify-between text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                        <span>Health Score</span>
                        <Gauge class="w-3.5 h-3.5" />
                      </div>
                      <div class="mt-2 flex items-baseline gap-1">
                        <span class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">96</span>
                        <span class="text-xs text-slate-500">/ 100</span>
                      </div>
                      <div class="mt-2 w-full bg-emerald-200 dark:bg-emerald-900 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          animate={{ width: ['70%', '96%', '92%'] }}
                          transition={{ duration: 6, repeat: Infinity }}
                          class="bg-emerald-500 h-full rounded-full"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Floating Network Nodes SVG Graphic */}
                  <div class="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 relative">
                    <div class="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-medium mb-2">
                      <span class="flex items-center gap-1.5">
                        <Cpu class="w-3.5 h-3.5 text-purple-500" />
                        <span>DOM Structural Nodes</span>
                      </span>
                      <span class="text-[10px] text-slate-400">Parsed instantly</span>
                    </div>

                    <svg viewBox="0 0 300 80" class="w-full h-16 stroke-current text-indigo-500/40">
                      <line x1="20" y1="40" x2="80" y2="20" strokeWidth="2" strokeDasharray="4 4" />
                      <line x1="80" y1="20" x2="160" y2="55" strokeWidth="2" />
                      <line x1="160" y1="55" x2="240" y2="25" strokeWidth="2" strokeDasharray="4 4" />
                      <line x1="240" y1="25" x2="280" y2="40" strokeWidth="2" />
                      
                      <circle cx="20" cy="40" r="5" class="fill-indigo-500 animate-ping" />
                      <circle cx="20" cy="40" r="4" class="fill-indigo-600" />
                      <circle cx="80" cy="20" r="4" class="fill-purple-500" />
                      <circle cx="160" cy="55" r="5" class="fill-emerald-500" />
                      <circle cx="240" cy="25" r="4" class="fill-blue-500" />
                      <circle cx="280" cy="40" r="4" class="fill-pink-500" />
                    </svg>
                  </div>

                  {/* Floating SEO Tag Pill */}
                  <motion.div
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    class="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 text-white text-xs font-mono shadow-md"
                  >
                    <div class="flex items-center gap-2">
                      <Search class="w-3.5 h-3.5 text-cyan-400" />
                      <span>&lt;meta name="description"&gt;</span>
                    </div>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      OPTIMIZED
                    </span>
                  </motion.div>

                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
