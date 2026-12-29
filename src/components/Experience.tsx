
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import type { ExperienceTranslation, ExperienceItem } from '../types';
import { TechText } from './TechIcon';

const Experience: React.FC<{ t: ExperienceTranslation }> = ({ t }) => {
  return (
    <section id="experiencia" className="scroll-mt-32">
      <div className="flex items-center gap-4 md:gap-5 mb-10 md:mb-16 lg:mb-20">
        <div className="p-3 md:p-4 rounded-2xl bg-lila-500/15 text-lila-600 dark:text-lila-400 shrink-0" aria-hidden="true">
          <Briefcase className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-slate-100 text-balance">{t.title}</h2>
      </div>

      <div className="relative space-y-6 sm:space-y-8 lg:space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px lg:before:mx-auto lg:before:translate-x-0 before:h-full before:w-0.5 lg:before:w-1 before:bg-gradient-to-b before:from-transparent before:via-lila-500/30 before:to-transparent">
        {t.items.map((item: ExperienceItem, index: number) => (          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative flex items-start lg:items-center justify-between lg:justify-normal lg:odd:flex-row-reverse group"
          >
            {/* Dot Indicator */}
            <div className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 mt-6 lg:mt-0 rounded-full border-2 border-lila-500/40 liquid-glass shadow-xl shrink-0 lg:order-1 lg:group-odd:-translate-x-1/2 lg:group-even:translate-x-1/2 bg-white dark:bg-slate-900 z-10">
              <div className="w-3 h-3 lg:w-4 lg:h-4 bg-gradient-to-br from-lila-500 to-violet-700 rounded-full animate-pulse"></div>
            </div>

            {/* Content Card */}
            <div className="w-[calc(100%-3.5rem)] sm:w-[calc(100%-4rem)] lg:w-[calc(50%-3.5rem)] liquid-glass p-5 sm:p-6 md:p-8 rounded-3xl md:rounded-[2rem] hover:border-lila-500/50 transition-all duration-500 shadow-xl border border-lila-500/10">
              <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2 sm:gap-4 mb-3 md:mb-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-black leading-snug text-slate-900 dark:text-slate-100">{item.role}</h3>
                <span className="text-[10px] sm:text-xs font-black px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-lila-600 text-white shadow-lg shadow-lila-600/20 uppercase tracking-wider sm:tracking-widest whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              <p className="text-lila-600 dark:text-lila-400 font-black text-base md:text-lg mb-4 md:mb-6">{item.company}</p>
              <ul className="space-y-3 md:space-y-4 text-slate-700 dark:text-slate-400 text-sm sm:text-base font-medium leading-relaxed">
                {item.desc.map((d: string, i: number) => (
                  <li key={i} className="flex gap-3 md:gap-4">
                    <span className="mt-2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-lila-500 shrink-0 shadow-sm shadow-lila-500"></span>
                    <TechText text={d} />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
