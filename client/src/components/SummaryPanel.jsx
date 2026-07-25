import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, XCircle, Award, CheckCircle } from 'lucide-react';

export const SummaryPanel = ({ score, targetUrl }) => {
  // Determine color scheme based on score
  const getScoreColor = (val) => {
    if (val >= 80) return { text: 'text-emerald-500', stroke: '#10b981', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', label: 'Excellent', icon: ShieldCheck };
    if (val >= 50) return { text: 'text-amber-500', stroke: '#f59e0b', bg: 'bg-amber-500/10', border: 'border-amber-500/30', label: 'Needs Optimization', icon: AlertTriangle };
    return { text: 'text-rose-500', stroke: '#ef4444', bg: 'bg-rose-500/10', border: 'border-rose-500/30', label: 'Critical Issues', icon: XCircle };
  };

  const style = getScoreColor(score);
  const StatusIcon = style.icon;

  // Circle SVG math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      class="w-full glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl overflow-hidden relative"
    >
      <div class="flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Circular Progress Ring */}
        <div class="relative flex items-center justify-center flex-shrink-0">
          <svg class="w-44 h-44 transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="88"
              cy="88"
              r={radius}
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              class="text-slate-200 dark:text-slate-800"
            />
            {/* Animated foreground ring */}
            <motion.circle
              cx="88"
              cy="88"
              r={radius}
              stroke={style.stroke}
              strokeWidth="12"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Center Score Text */}
          <div class="absolute flex flex-col items-center justify-center text-center">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              class={`text-4xl font-extrabold tracking-tight ${style.text}`}
            >
              {score}
            </motion.span>
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">
              out of 100
            </span>
          </div>
        </div>

        {/* Details & Grade */}
        <div class="space-y-4 text-center md:text-left flex-1">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border uppercase tracking-wider shadow-sm ${style.bg} ${style.border} ${style.text}`}>
            <StatusIcon class="w-4 h-4" />
            <span>Health Status: {style.label}</span>
          </div>

          <div>
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Website Audit Summary
            </h3>
            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono truncate max-w-lg mt-1">
              Target: {targetUrl}
            </p>
          </div>

          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {score >= 80
              ? 'Your webpage demonstrates solid technical health with strong SEO signals, clean structure, and fast server responsiveness.'
              : score >= 50
              ? 'Your webpage is functional but has key areas for optimization in heading hierarchy, meta tags, or image accessibility.'
              : 'Your webpage requires immediate attention to resolve missing metadata, headings, or severe accessibility gaps.'}
          </p>

          {/* Benchmark Checklist Summary */}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-xs">
            <div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <CheckCircle class="w-3.5 h-3.5 text-emerald-500" />
              <span>Speed (+20)</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <CheckCircle class="w-3.5 h-3.5 text-emerald-500" />
              <span>Title (+20)</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <CheckCircle class="w-3.5 h-3.5 text-emerald-500" />
              <span>Meta Tag (+20)</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <CheckCircle class="w-3.5 h-3.5 text-emerald-500" />
              <span>H1 Tags (+20)</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <CheckCircle class="w-3.5 h-3.5 text-emerald-500" />
              <span>Image Alt (+20)</span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
