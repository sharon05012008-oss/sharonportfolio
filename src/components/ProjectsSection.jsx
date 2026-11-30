import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderOpen } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

// Custom conceptual art visuals for each project — abstract futuristic illustrations (never fake screenshots)
function ProjectArtwork({ type }) {
  switch (type) {
    case 'playground':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="projGlow1" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#FF1493" stopOpacity="0.48" />
              <stop offset="60%" stopColor="#FF00A8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#13000F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="projLine1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF69B4" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#FF1493" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect width="420" height="220" fill="#180013" />
          <circle cx="210" cy="110" r="105" fill="url(#projGlow1)" />
          {/* Neural lattice */}
          {[
            [86, 62], [86, 110], [86, 158],
            [178, 46], [178, 90], [178, 134], [178, 176],
            [274, 72], [274, 118], [274, 160],
            [346, 110],
          ].map(([x, y], i) => (
            <g key={i}>
              {i < 3 &&
                [46, 90, 134, 176].map((ny, j) => (
                  <line
                    key={`l1-${i}-${j}`}
                    x1={x}
                    y1={y}
                    x2={178}
                    y2={ny}
                    stroke="rgba(255,105,180,0.22)"
                    strokeWidth="1"
                  />
                ))}
              {i >= 3 &&
                i < 7 &&
                [72, 118, 160].map((ny, j) => (
                  <line
                    key={`l2-${i}-${j}`}
                    x1={x}
                    y1={y}
                    x2={274}
                    y2={ny}
                    stroke="rgba(255,20,147,0.34)"
                    strokeWidth="1.15"
                  />
                ))}
              {i >= 7 && i < 10 && (
                <line x1={x} y1={y} x2={346} y2={110} stroke="url(#projLine1)" strokeWidth="1.5" />
              )}
              <circle
                cx={x}
                cy={y}
                r={i === 10 ? 11 : 5.5}
                fill={i === 10 ? '#FF1493' : '#240019'}
                stroke={i === 10 ? '#FFFFFF' : '#FF69B4'}
                strokeWidth="1.6"
              />
            </g>
          ))}
          <circle cx="346" cy="110" r="22" fill="none" stroke="rgba(255,105,180,0.35)" strokeDasharray="4 4" />
          <text x="24" y="204" fill="#FF88CA" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            AI // INTERACTIVE LAB
          </text>
        </svg>
      );

    case 'pipeline':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF69B4" />
              <stop offset="50%" stopColor="#FF1493" />
              <stop offset="100%" stopColor="#FF00A8" />
            </linearGradient>
          </defs>
          <rect width="420" height="220" fill="#180013" />
          {/* Flowing pipeline spine */}
          <line x1="48" y1="114" x2="372" y2="114" stroke="url(#pipeGrad)" strokeWidth="2.5" strokeDasharray="6 4" />
          {[
            { x: 64, label: 'TEXT', sub: 'Input' },
            { x: 162, label: 'TOKENS', sub: 'Transform' },
            { x: 260, label: 'CONTEXT', sub: 'Attention' },
            { x: 356, label: 'OUTPUT', sub: 'Generate' },
          ].map((stage, idx) => (
            <g key={stage.label}>
              <rect
                x={stage.x - 38}
                y="78"
                width="76"
                height="72"
                rx="16"
                fill="rgba(48, 4, 36, 0.9)"
                stroke={idx === 2 ? '#FF1493' : 'rgba(255,105,180,0.4)'}
                strokeWidth={idx === 2 ? '2' : '1.2'}
              />
              <circle cx={stage.x} cy="99" r="5" fill={idx === 3 ? '#FFFFFF' : '#FF69B4'} />
              <text
                x={stage.x}
                y="122"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.label}
              </text>
              <text
                x={stage.x}
                y="137"
                textAnchor="middle"
                fill="#D6A3C2"
                fontSize="8"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {stage.sub}
              </text>
            </g>
          ))}
          <text x="24" y="204" fill="#FF88CA" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            FLOW // TOKEN TO RESPONSE
          </text>
        </svg>
      );

    case 'perplexity':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="perpGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF00A8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#180013" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="220" fill="#180013" />
          <circle cx="210" cy="116" r="95" fill="url(#perpGlow)" />
          {/* Prism compass & radiating discovery rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = 210 + Math.cos(rad) * 78;
            const y2 = 116 + Math.sin(rad) * 62;
            return (
              <g key={deg}>
                <line
                  x1="210"
                  y1="116"
                  x2={x2}
                  y2={y2}
                  stroke="rgba(255,105,180,0.34)"
                  strokeWidth="1.2"
                />
                <circle cx={x2} cy={y2} r="4" fill="#240019" stroke="#FF69B4" strokeWidth="1.4" />
              </g>
            );
          })}
          <ellipse cx="210" cy="116" rx="78" ry="62" fill="none" stroke="rgba(255,20,147,0.38)" strokeDasharray="5 5" />
          <polygon
            points="210,74 244,116 210,158 176,116"
            fill="rgba(255,20,147,0.22)"
            stroke="#FF69B4"
            strokeWidth="1.8"
          />
          <circle cx="210" cy="116" r="10" fill="#FFFFFF" />
          <text x="24" y="204" fill="#FF88CA" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            DISCOVERY // AI SEARCH SYNTHESIS
          </text>
        </svg>
      );

    case 'search':
    default:
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
          <rect width="420" height="220" fill="#180013" />
          {/* Stylized retrieval & ranking bars */}
          {[
            { y: 66, w: 215, rank: '#1', active: true },
            { y: 102, w: 175, rank: '#2', active: false },
            { y: 138, w: 136, rank: '#3', active: false },
            { y: 174, w: 96, rank: '#4', active: false },
          ].map((row) => (
            <g key={row.rank}>
              <text
                x="44"
                y={row.y + 4}
                fill={row.active ? '#FF69B4' : '#D6A3C2'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {row.rank}
              </text>
              <rect
                x="74"
                y={row.y - 10}
                width={row.w}
                height="20"
                rx="10"
                fill={row.active ? 'rgba(255,20,147,0.35)' : 'rgba(255,105,180,0.12)'}
                stroke={row.active ? '#FF1493' : 'rgba(255,105,180,0.25)'}
                strokeWidth="1.2"
              />
            </g>
          ))}
          {/* Magnifier lens motif */}
          <circle
            cx="336"
            cy="104"
            r="34"
            fill="rgba(255,20,147,0.16)"
            stroke="#FF69B4"
            strokeWidth="2.2"
          />
          <circle cx="336" cy="104" r="19" fill="none" stroke="rgba(255,255,255,0.45)" strokeDasharray="3 3" />
          <line x1="360" y1="129" x2="386" y2="155" stroke="#FF1493" strokeWidth="4.5" strokeLinecap="round" />
          <text x="24" y="204" fill="#FF88CA" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            INDEX // MATCHING &amp; RANKING
          </text>
        </svg>
      );
  }
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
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
              <span>03 // FEATURED WORK</span>
            </span>
            <h2
              id="projects-heading"
              className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              THINGS I&apos;VE{' '}
              <span className="text-gradient-pink">BUILT</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-[#D6A3C2] sm:text-lg">
            Turning curiosity into code, and ideas into interactive experiences.
          </p>
        </motion.div>

        {/* 2x2 Project Showcase Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group glass-card glass-card-hover relative flex flex-col overflow-hidden rounded-[28px]"
            >
              {/* Artwork Preview Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#FF69B4]/16 bg-[#180013]">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <ProjectArtwork type={project.visualType} />
                </div>

                {/* Top overlay badges */}
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#FF69B4]/35 bg-[#13000F]/80 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF88CA] backdrop-blur-md">
                    PROJECT {project.number}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} in new tab`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF69B4]/35 bg-[#13000F]/80 text-white backdrop-blur-md transition-all hover:border-[#FF1493] hover:bg-[#FF1493] hover:shadow-[0_0_20px_rgba(255,20,147,0.8)]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                {/* Subtle bottom gradient blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1E0117] to-transparent"
                />
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#FF69B4]/22 bg-[#FF1493]/10 px-3 py-1 font-mono text-[11px] text-[#FFB8DE]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#FFB8DE] sm:text-[1.65rem]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#D6A3C2] sm:text-[15px]">
                    {project.description}
                  </p>
                </div>

                {/* Action Buttons: Live Demo & Open Project (both open real live link in new tab) */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#FF69B4]/14 pt-5">
                  <MagneticButton
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2 rounded-full bg-gradient-to-r from-[#FF1493] to-[#FF00A8] px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(255,20,147,0.8)] hover:shadow-[0_0_32px_-4px_rgba(255,0,168,0.95)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </MagneticButton>

                  <MagneticButton
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2 rounded-full border border-[#FF69B4]/35 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#FF1493] hover:bg-[#FF1493]/16"
                  >
                    <FolderOpen className="h-4 w-4 text-[#FF69B4]" />
                    <span>Open Project</span>
                  </MagneticButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
