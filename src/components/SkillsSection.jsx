import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Core & Code', 'Web Foundations', 'AI & ML', 'Workflow', 'Mindset'];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="eyebrow-pill mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#FF69B4]" />
              <span>06 // CURRENTLY LEARNING &amp; EXPLORING</span>
            </span>
            <h2
              id="skills-heading"
              className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              MY TECH <span className="text-gradient-electric">TOOLKIT</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#D6A3C2] sm:text-base">
            I&apos;m at the beginning of my engineering journey — actively practicing, experimenting,
            and building curiosity across these core technologies and ideas.
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter toolkit by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all ${
                  active
                    ? 'border border-[#FF1493] bg-[#FF1493]/25 text-white shadow-[0_0_20px_-4px_rgba(255,20,147,0.7)]'
                    : 'border border-[#FF69B4]/20 bg-white/[0.03] text-[#D6A3C2] hover:border-[#FF69B4]/45 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Animated Interactive Skill Grid */}
        <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              whileHover={{ y: -5, scale: 1.015 }}
              className="group glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-5"
            >
              {/* Subtle corner radiance */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-24 w-24 rounded-full bg-[#FF1493]/20 blur-[40px] transition-opacity duration-300 group-hover:opacity-90"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#FF69B4] uppercase">
                    {skill.category}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#FF1493]/70 transition-all group-hover:bg-[#FF69B4] group-hover:shadow-[0_0_10px_#FF1493]" />
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-[#FFB8DE]">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[#D6A3C2]">{skill.note}</p>
              </div>

              <div className="mt-5 border-t border-[#FF69B4]/14 pt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF69B4]/22 bg-[#FF1493]/10 px-2.5 py-1 font-mono text-[10px] text-[#FFB8DE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF69B4]" />
                  {skill.stage}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
