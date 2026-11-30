import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function AmbientBackdrop() {
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setHasFinePointer(mq.matches);

    const handleMove = (e) => {
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
    };

    if (mq.matches) {
      window.addEventListener('pointermove', handleMove, { passive: true });
    }
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(122, 6, 76, 0.48), transparent 65%), radial-gradient(ellipse 65% 50% at 95% 30%, rgba(255, 0, 168, 0.16), transparent 60%), radial-gradient(ellipse 60% 55% at 5% 80%, rgba(255, 20, 147, 0.14), transparent 65%), linear-gradient(180deg, #240019 0%, #190012 45%, #13000F 100%)',
        }}
      />

      {/* Ambient blurred light sculptures */}
      <div
        className="animate-float-slow absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 20, 147, 0.72) 0%, rgba(255, 0, 168, 0.2) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-float-slow-reverse absolute top-[42%] -left-40 h-[480px] w-[480px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 105, 180, 0.55) 0%, rgba(118, 0, 72, 0.25) 60%, transparent 78%)',
        }}
      />
      <div
        className="animate-float-slow absolute bottom-[-140px] right-[18%] h-[440px] w-[440px] rounded-full opacity-25 blur-[135px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 0, 168, 0.65) 0%, rgba(36, 0, 25, 0.1) 70%, transparent 80%)',
        }}
      />

      {/* Subtle architectural grid with vignette mask */}
      <div
        className="fuchsia-grid absolute inset-0 opacity-60"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 70% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 70% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      {/* Cursor-following subtle fuchsia glow */}
      {hasFinePointer && (
        <motion.div
          style={{ x: springX, y: springY }}
          className="fixed top-0 left-0 h-[480px] w-[480px] rounded-full opacity-25 mix-blend-screen will-change-transform"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 20, 147, 0.42) 0%, rgba(255, 105, 180, 0.14) 38%, transparent 72%)',
            }}
          />
        </motion.div>
      )}

      {/* Subtle tactile film grain texture */}
      <div className="noise-overlay absolute inset-0 opacity-[0.06] mix-blend-overlay" />
    </div>
  );
}
