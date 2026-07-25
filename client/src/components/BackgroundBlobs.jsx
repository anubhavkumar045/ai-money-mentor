import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundBlobs = () => {
  return (
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top Left Gradient Blob */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        class="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-purple-600/10 rounded-full blur-3xl dark:opacity-70 opacity-50"
      />

      {/* Top Right Glowing Blob */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        class="absolute top-20 -right-40 w-[30rem] h-[30rem] bg-gradient-to-bl from-purple-600/20 via-pink-500/15 to-blue-600/10 rounded-full blur-3xl dark:opacity-60 opacity-40"
      />

      {/* Center Bottom Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -30, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gradient-to-r from-cyan-500/10 via-blue-500/15 to-indigo-500/10 rounded-full blur-3xl dark:opacity-50 opacity-30"
      />

      {/* Floating Tiny Particles */}
      <div class="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.07] dark:opacity-[0.12]" />
    </div>
  );
};
