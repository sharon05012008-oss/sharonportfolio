import React from 'react';
import { motion } from 'framer-motion';
import { BIO_CARDS } from '../data/portfolioData';

function BioIllustration({ id }) {
  switch (id) {
    case 'basketball':
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" aria-hidden="true">
          <defs>
            <linearGradient id="bballGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF69B4" />
              <stop offset="100%" stopColor="#FF1493" />
            </linearGradient>
          </defs>
          {/* Court arc */}
          <path d="M12 74 Q60 44 108 74" fill="none" stroke="rgba(255,105,180,0.22)" strokeWidth="1.5" strokeDasharray="3 4" />
          {/* Basketball sphere */}
          <circle cx="60" cy="40" r="24" fill="rgba(255,20,147,0.16)" stroke="url(#bballGrad)" strokeWidth="2" />
          <path d="M36 40 H84" stroke="#FF69B4" strokeWidth="1.4" />
          <path d="M60 16 V64" stroke="#FF69B4" strokeWidth="1.4" />
          <path d="M43 23 C52 34, 52 46, 43 57" fill="none" stroke="#FF88CA" strokeWidth="1.4" />
          <path d="M77 23 C68 34, 68 46, 77 57" fill="none" stroke="#FF88CA" strokeWidth="1.4" />
          {/* Motion trail */}
          <path d="M16 28 Q26 22 33 25" fill="none" stroke="#FF1493" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <path d="M12 37 Q22 34 30 36" fill="none" stroke="#FF69B4" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case 'sprint':
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" aria-hidden="true">
          {/* Track lanes */}
          <line x1="10" y1="68" x2="110" y2="68" stroke="rgba(255,105,180,0.25)" strokeWidth="1.5" />
          <line x1="18" y1="58" x2="112" y2="58" stroke="rgba(255,20,147,0.3)" strokeWidth="1.2" strokeDasharray="5 4" />
          {/* Speed burst lines */}
          <line x1="12" y1="30" x2="48" y2="30" stroke="#FF1493" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="40" x2="62" y2="40" stroke="#FF69B4" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          <line x1="8" y1="49" x2="40" y2="49" stroke="#FF00A8" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          {/* Geometric sprinter arrow & stopwatch ring */}
          <circle cx="84" cy="36" r="19" fill="rgba(255,0,168,0.14)" stroke="#FF69B4" strokeWidth="1.8" />
          <path d="M76 36 L88 30 L85 36 L93 36 L81 44 L84 37 Z" fill="#FFFFFF" />
          <text x="84" y="79" textAnchor="middle" fill="#FF88CA" fontSize="9" fontFamily="JetBrains Mono, monospace">
            100M
          </text>
        </svg>
      );
    case 'national-athlete':
      return (
        <svg viewBox="0 0 100 80" className="h-16 w-24" aria-hidden="true">
          {/* Podium / Star Laurel */}
          <polygon
            points="50,12 56,28 73,28 59,38 64,54 50,44 36,54 41,38 27,28 44,28"
            fill="rgba(255,20,147,0.2)"
            stroke="#FF69B4"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="34" r="5" fill="#FFFFFF" />
          <path d="M22 60 Q50 74 78 60" fill="none" stroke="#FF1493" strokeWidth="1.8" strokeLinecap="round" />
          <text x="50" y="74" textAnchor="middle" fill="#D6A3C2" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            2× AOTY
          </text>
        </svg>
      );
    case 'leadership':
      return (
        <svg viewBox="0 0 100 80" className="h-16 w-24" aria-hidden="true">
          {/* Connected team nodes + Captain crown */}
          <line x1="50" y1="24" x2="24" y2="56" stroke="rgba(255,105,180,0.4)" strokeWidth="1.4" />
          <line x1="50" y1="24" x2="76" y2="56" stroke="rgba(255,105,180,0.4)" strokeWidth="1.4" />
          <line x1="24" y1="56" x2="76" y2="56" stroke="rgba(255,20,147,0.35)" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="50" cy="24" r="10" fill="rgba(255,20,147,0.28)" stroke="#FF69B4" strokeWidth="1.8" />
          <circle cx="50" cy="24" r="3.5" fill="#FFFFFF" />
          <circle cx="24" cy="56" r="7" fill="rgba(255,105,180,0.16)" stroke="#FF69B4" strokeWidth="1.4" />
          <circle cx="76" cy="56" r="7" fill="rgba(255,105,180,0.16)" stroke="#FF69B4" strokeWidth="1.4" />
          <circle cx="50" cy="56" r="7" fill="rgba(255,0,168,0.2)" stroke="#FF1493" strokeWidth="1.4" />
        </svg>
      );
    case 'ncc':
    default:
      return (
        <svg viewBox="0 0 100 80" className="h-16 w-24" aria-hidden="true">
          {/* Shield & Chevron */}
          <path
            d="M50 10 L76 20 V42 C76 57 64 67 50 72 C36 67 24 57 24 42 V20 Z"
            fill="rgba(255,20,147,0.18)"
            stroke="#FF69B4"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M38 40 L50 30 L62 40" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 49 L50 40 L60 49" fill="none" stroke="#FF69B4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function BioSection() {
  return (
    <section
      id="bio"
      aria-labelledby="bio-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="eyebrow-pill mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF1493]" />
              <span>02 // ATHLETICS &amp; CHARACTER</span>
            </span>
            <h2
              id="bio-heading"
              className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              BEYOND THE{' '}
              <span className="text-gradient-pink">SCREEN</span>
            </h2>
          </div>
          <p className="max-w-md font-editorial text-2xl italic text-[#FF8AC8] sm:text-3xl">
            &ldquo;There&apos;s more to me than just code.&rdquo;
          </p>
        </motion.div>

        {/* 5 Interactive Bento Cards (2 wide on top + 3 sculpted below) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {BIO_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-[26px] p-6 sm:p-7 ${card.span}`}
            >
              {/* Top hover pink outline glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-20 blur-[65px] transition-opacity duration-500 group-hover:opacity-55"
                style={{ backgroundColor: card.accent }}
              />

              {/* Header + Custom Illustration */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF69B4] uppercase">
                    0{idx + 1} // {card.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#FFB8DE]">
                    {card.title}
                  </h3>
                </div>
                <div className="shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
                  <BioIllustration id={card.id} />
                </div>
              </div>

              {/* Description */}
              <p className="relative z-10 mt-5 text-sm leading-relaxed text-[#D6A3C2] sm:text-[15px]">
                {card.description}
              </p>

              {/* Bottom Trait Pills */}
              <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-[#FF69B4]/14 pt-4">
                {card.traits.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full border border-[#FF69B4]/22 bg-[#FF1493]/10 px-3 py-1 font-mono text-[11px] text-[#FFB8DE]"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
