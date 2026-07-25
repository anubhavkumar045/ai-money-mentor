import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, RotateCcw, ShieldAlert, ArrowLeft } from 'lucide-react';

export const ErrorCard = ({ errorMessage, onRetry }) => {
  return (
    <div class="w-full max-w-2xl mx-auto my-8 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        class="glass-card rounded-3xl p-8 sm:p-10 border border-rose-500/30 text-center space-y-6 shadow-2xl relative overflow-hidden"
      >
        {/* Glow Background */}
        <div class="absolute -right-10 -top-10 w-40 h-40 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Animated Error Illustration SVG */}
        <div class="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div class="absolute inset-0 rounded-full bg-rose-500/20 animate-pulse" />
          <div class="p-4 rounded-3xl bg-gradient-to-tr from-rose-600 to-pink-600 text-white shadow-lg shadow-rose-500/40">
            <AlertOctagon class="w-10 h-10 animate-bounce" />
          </div>
        </div>

        {/* Messaging */}
        <div class="space-y-2 max-w-md mx-auto">
          <h3 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Audit Request Unsuccessful
          </h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {errorMessage || 'We were unable to analyze the specified web address. Please verify that the site is publicly accessible.'}
          </p>
        </div>

        {/* Retry Button */}
        <div class="pt-2 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRetry}
            class="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw class="w-4 h-4" />
            <span>Try Again</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
