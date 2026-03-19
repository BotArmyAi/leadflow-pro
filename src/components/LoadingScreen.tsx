'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B]"
        >
          {/* Ambient glow */}
          <div className="absolute h-64 w-64 rounded-full bg-[#2563EB]/20 blur-[100px]" />
          <div className="absolute h-48 w-48 translate-x-12 rounded-full bg-[#7C3AED]/20 blur-[80px]" />

          <div className="relative flex flex-col items-center gap-6">
            {/* Logo spark */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg
                viewBox="0 0 48 48"
                fill="none"
                className="h-16 w-16"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="loading-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <path
                  d="M24 4L29 15L40 18L32 26L34 38L24 33L14 38L16 26L8 18L19 15L24 4Z"
                  fill="url(#loading-grad)"
                />
              </svg>
            </motion.div>

            {/* Brand text */}
            <motion.div
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-center"
            >
              <h1 className="text-3xl font-bold text-white">
                Lead
                <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                  Flow
                </span>{' '}
                Pro
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Intelligent Lead Generation
              </p>
            </motion.div>

            {/* Loading bar */}
            <div className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#2563EB] to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
