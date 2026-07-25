import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radar, CheckCircle2, Globe, Search, Layers, Image as ImageIcon, FileText } from 'lucide-react';

export const LoadingScanner = () => {
  const steps = [
    { text: 'Fetching website...', icon: Globe, percent: 15 },
    { text: 'Parsing HTML...', icon: FileText, percent: 35 },
    { text: 'Finding metadata...', icon: Search, percent: 55 },
    { text: 'Counting headings...', icon: Layers, percent: 75 },
    { text: 'Checking images...', icon: ImageIcon, percent: 90 },
    { text: 'Generating report...', icon: CheckCircle2, percent: 98 },
  ];

  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 900);

    return () => clearInterval(interval);
  }, [steps.length]);

  const currentStep = steps[currentStepIndex];
  const StepIcon = currentStep.icon;

  return (
    <div class="w-full max-w-2xl mx-auto my-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        class="glass-card rounded-3xl p-8 md:p-10 border border-indigo-500/20 text-center space-y-8 shadow-2xl relative overflow-hidden"
      >
        {/* Animated Radar Graphic */}
        <div class="relative w-36 h-36 mx-auto flex items-center justify-center">
          {/* Outer Pulsing Rings */}
          <div class="absolute inset-0 rounded-full border border-indigo-500/30 animate-ping opacity-25" />
          <div class="absolute inset-2 rounded-full border border-indigo-500/20" />
          <div class="absolute inset-6 rounded-full border border-indigo-500/30" />
          <div class="absolute inset-10 rounded-full border border-indigo-500/40" />

          {/* Radar Sweep Arc */}
          <div class="absolute inset-0 rounded-full animate-radar origin-center pointer-events-none">
            <div class="w-1/2 h-1/2 bg-gradient-to-br from-indigo-500/40 via-cyan-500/20 to-transparent rounded-tl-full" />
          </div>

          {/* Center Pulsing Icon */}
          <div class="relative z-10 p-4 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/50">
            <Radar class="w-8 h-8 animate-spin-slow text-white" />
          </div>
        </div>

        {/* Status Text & Step Icon */}
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 font-semibold text-sm border border-indigo-200 dark:border-indigo-800">
            <StepIcon class="w-4 h-4 text-indigo-500 animate-bounce" />
            <span>{currentStep.text}</span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Performing real-time HTTP analysis & DOM parsing
          </p>
        </div>

        {/* Progress Bar */}
        <div class="space-y-2">
          <div class="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Audit Progress</span>
            <span>{currentStep.percent}%</span>
          </div>
          <div class="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${currentStep.percent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              class="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full shadow-sm"
            />
          </div>
        </div>

        {/* Step Indicator Pills */}
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
          {steps.map((step, idx) => (
            <div
              key={idx}
              class={`h-1.5 rounded-full transition-all duration-500 ${
                idx <= currentStepIndex
                  ? 'bg-indigo-600 dark:bg-indigo-400 shadow-sm'
                  : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>

      </motion.div>
    </div>
  );
};
