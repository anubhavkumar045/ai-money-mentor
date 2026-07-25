import React from 'react';
import { Activity, Heart, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer class="w-full mt-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md py-8 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand */}
        <div class="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
          <div class="p-1.5 rounded-lg bg-indigo-600 text-white">
            <Activity class="w-4 h-4" />
          </div>
          <span class="font-bold text-slate-900 dark:text-white">PagePulse</span>
          <span class="text-xs text-slate-400">© {new Date().getFullYear()}</span>
        </div>

        {/* Mandatory Requirement Link */}
        <div class="text-sm font-medium">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 underline decoration-indigo-500/40 hover:decoration-indigo-500 transition-all"
          >
            <span>Built for Digital Heroes Training Task</span>
            <ExternalLink class="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
};
