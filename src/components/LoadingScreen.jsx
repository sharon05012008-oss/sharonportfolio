import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let frame;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 220);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sr-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -28,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#13000F]"
          role="status"
          aria-label="Loading Sharon Robinson Portfolio"
        >
          {/* Ambient center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full opacity-45 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, #FF1493 0%, #FF00A8 45%, transparent 72%)',
            }}
          />

          {/* Orbital SR Monogram */}
          <div className="relative flex items-center justify-center">
            <motion.svg
              viewBox="0 0 180 180"
              className="h-44 w-44"
              initial={{ rotate: -25, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <defs>
                <linearGradient id="srRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF69B4" />
                  <stop offset="50%" stopColor="#FF1493" />
                  <stop offset="100%" stopColor="#FF00A8" />
                </linearGradient>
              </defs>
              {/* Outer subtle ring */}
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="rgba(255, 105, 180, 0.15)"
                strokeWidth="1"
              />
              {/* Animated sweeping arc */}
              <motion.circle
                cx="90"
                cy="90"
                r="74"
                fill="none"
                stroke="url(#srRingGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={465}
                initial={{ strokeDashoffset: 465 }}
                animate={{ strokeDashoffset: 465 - (465 * progress) / 100 }}
                transition={{ ease: 'linear', duration: 0.08 }}
                transform="rotate(-90 90 90)"
              />
              {/* Inner rotated diamond */}
              <rect
                x="44"
                y="44"
                width="92"
                height="92"
                rx="16"
                fill="rgba(36, 0, 25, 0.72)"
                stroke="rgba(255, 105, 180, 0.35)"
                strokeWidth="1"
                transform="rotate(45 90 90)"
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute flex flex-col items-center"
            >
              <span className="font-display text-4xl font-extrabold tracking-[0.14em] text-white drop-shadow-[0_0_24px_rgba(255,20,147,0.7)]">
                SR
              </span>
              <span className="mt-0.5 h-1 w-8 rounded-full bg-gradient-to-r from-[#FF69B4] via-[#FF1493] to-[#FF00A8]" />
            </motion.div>
          </div>

          {/* Monospace loading indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.26em] text-[#D6A3C2] uppercase">
              <span>SHARON ROBINSON</span>
              <span className="text-[#FF1493]">•</span>
              <span className="w-10 text-right text-white">{progress}%</span>
            </div>
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF69B4] via-[#FF1493] to-[#FF00A8] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
