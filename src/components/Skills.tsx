
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS_DATA } from '../constants';
import { Cpu } from 'lucide-react';
import type { SkillsTranslation } from '../types';
import { TechIcons } from './TechIcon';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.04, staggerDirection: -1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.75, y: 24 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring' as const, stiffness: 260, damping: 22 }
  },
  exit: { opacity: 0, scale: 0.85, y: -12, transition: { duration: 0.15 } }
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const Skills: React.FC<{ t: SkillsTranslation }> = ({ t }) => {
  const [activeCategory, setActiveCategory] = useState(SKILLS_DATA[0].name);

  // Flechas izquierda/derecha, Inicio y Fin para moverse entre pestañas (patrón ARIA de tabs)
  const handleTabKeys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const idx = SKILLS_DATA.findIndex(c => c.name === activeCategory);
    const last = SKILLS_DATA.length - 1;
    const next =
      e.key === 'Home' ? 0 :
      e.key === 'End' ? last :
      e.key === 'ArrowRight' ? (idx === last ? 0 : idx + 1) :
      (idx === 0 ? last : idx - 1);
    const name = SKILLS_DATA[next].name;
    setActiveCategory(name);
    document.getElementById(`tab-${slug(name)}`)?.focus();
  };

  return (
    <section id="habilidades" className="scroll-mt-32">
      <div className="flex flex-col items-center mb-10 md:mb-16 lg:mb-20 text-center">
        <div className="p-3 md:p-4 rounded-3xl bg-lila-500/15 text-lila-600 dark:text-lila-400 mb-4 md:mb-6" aria-hidden="true">
          <Cpu className="w-7 h-7 md:w-9 md:h-9" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 md:mb-6 tracking-tight text-balance">{t.title}</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base md:text-lg font-medium leading-relaxed text-balance">
          {t.description}
        </p>
      </div>

      {/* Tabs Switcher */}
      <div
        role="tablist"
        aria-label={t.title}
        onKeyDown={handleTabKeys}
        className="grid grid-cols-3 lg:flex lg:flex-row lg:justify-center gap-1 sm:gap-2 lg:gap-3 mb-10 md:mb-16 p-1.5 sm:p-2 liquid-glass w-full lg:w-fit max-w-3xl mx-auto rounded-3xl sm:rounded-[2rem] border border-lila-500/10"
      >
        {SKILLS_DATA.map((cat, i) => {
          const selected = activeCategory === cat.name;
          return (
            <button
              key={cat.name}
              id={`tab-${slug(cat.name)}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`tabpanel-${slug(cat.name)}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveCategory(cat.name)}
              className={`lg:whitespace-nowrap min-h-[44px] px-2 sm:px-4 lg:px-8 py-2 sm:py-2.5 md:py-3 rounded-2xl sm:rounded-[1.5rem] text-[10px] leading-tight sm:text-[11px] md:text-sm font-black uppercase tracking-wide sm:tracking-widest transition-all duration-300 relative ${
                selected
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-lila-600 dark:hover:text-lila-400 hover:bg-white/10 dark:hover:bg-white/5'
              }`}
            >
              <span className="relative z-10">{t.groups[i] ?? cat.name}</span>
              {selected && (
                <motion.div
                  layoutId="catTabHighlight"
                  className="absolute inset-0 bg-gradient-to-r from-lila-600 to-violet-700 rounded-2xl sm:rounded-[1.5rem] shadow-xl shadow-lila-600/30"
                  transition={{ type: 'spring', bounce: 0.1, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Grid Container */}
      <div className="min-h-[300px] md:min-h-[400px] flex items-start md:items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`tabpanel-${slug(activeCategory)}`}
            role="tabpanel"
            aria-labelledby={`tab-${slug(activeCategory)}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 w-full max-w-6xl mx-auto sm:px-4"
          >
            {SKILLS_DATA.find(c => c.name === activeCategory)?.skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -8 }}
                className="relative group"
              >
                <div className="organic-shape w-full aspect-square liquid-glass flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-lila-500/5 via-transparent to-transparent group-hover:from-lila-500/15 group-hover:border-lila-500/40 transition-all duration-700 shadow-xl border border-lila-500/10">
                  <div className="mb-3 md:mb-5 text-lila-600 dark:text-lila-400 group-hover:scale-125 group-hover:rotate-3 transition-transform duration-500" aria-hidden="true">
                    <TechIcons name={skill.name} size={28} brand={false} />
                  </div>
                  <h4 className="text-xs sm:text-sm md:text-base font-black text-slate-900 dark:text-slate-100 text-center tracking-tight leading-snug mb-3 md:mb-4 uppercase">
                    {skill.name}
                  </h4>

                  {/* Visual Progress */}
                  <div className="w-16 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden" aria-hidden="true">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-lila-500 to-violet-600"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
