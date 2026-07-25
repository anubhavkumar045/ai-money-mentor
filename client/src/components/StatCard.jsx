import React from 'react';
import { motion } from 'framer-motion';

export const StatCard = ({ icon: Icon, label, value, description, colorTheme, delay = 0 }) => {
  const colors = {
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-200/80 dark:border-emerald-800/60',
      iconBg: 'bg-emerald-500',
      text: 'text-emerald-700 dark:text-emerald-300',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/40',
      border: 'border-blue-200/80 dark:border-blue-800/60',
      iconBg: 'bg-blue-500',
      text: 'text-blue-700 dark:text-blue-300',
      badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
    },
    indigo: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
      border: 'border-indigo-200/80 dark:border-indigo-800/60',
      iconBg: 'bg-indigo-500',
      text: 'text-indigo-700 dark:text-indigo-300',
      badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-300',
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/40',
      border: 'border-purple-200/80 dark:border-purple-800/60',
      iconBg: 'bg-purple-500',
      text: 'text-purple-700 dark:text-purple-300',
      badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-300',
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-200/80 dark:border-amber-800/60',
      iconBg: 'bg-amber-500',
      text: 'text-amber-700 dark:text-amber-300',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      border: 'border-rose-200/80 dark:border-rose-800/60',
      iconBg: 'bg-rose-500',
      text: 'text-rose-700 dark:text-rose-300',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300',
    },
    cyan: {
      bg: 'bg-cyan-50 dark:bg-cyan-950/40',
      border: 'border-cyan-200/80 dark:border-cyan-800/60',
      iconBg: 'bg-cyan-500',
      text: 'text-cyan-700 dark:text-cyan-300',
      badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-300',
    },
  };

  const theme = colors[colorTheme] || colors.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      class={`glass-card rounded-2xl p-5 border ${theme.border} shadow-md flex flex-col justify-between h-full transition-all`}
    >
      <div class="space-y-3">
        {/* Header with Icon & Label */}
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </span>
          <div class={`p-2 rounded-xl ${theme.iconBg} text-white shadow-md`}>
            <Icon class="w-4 h-4" />
          </div>
        </div>

        {/* Value */}
        <div class="pt-1">
          <p class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight line-clamp-2 break-words">
            {value || <span class="text-slate-400 font-normal text-sm italic">Not present</span>}
          </p>
        </div>
      </div>

      {/* Description */}
      <div class="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60">
        <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
};
