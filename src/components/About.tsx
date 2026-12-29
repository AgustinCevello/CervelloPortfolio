
import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin } from 'lucide-react';
import type { AboutTranslation } from '../types';
import { TechText } from './TechIcon';

const About: React.FC<{ t: AboutTranslation }> = ({ t }) => {
  return (
    <section id="sobre-mi" className="scroll-mt-32">
      <div className="flex items-center gap-4 md:gap-5 mb-10 md:mb-16">
        <div className="p-3 md:p-4 rounded-2xl bg-lila-500/15 text-lila-600 dark:text-lila-400 shrink-0" aria-hidden="true">
          <User className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-slate-100">{t.title}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 liquid-glass p-6 sm:p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] border border-lila-500/10 hover:border-lila-500/40 transition-all duration-700 shadow-xl space-y-5 md:space-y-8 text-base sm:text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed font-medium"
        >
          <p dangerouslySetInnerHTML={{ __html: t.p1 }} />
          <p dangerouslySetInnerHTML={{ __html: t.p2 }} />
          <p><TechText text={t.p3} /></p>
          
          <div className="flex items-start sm:items-center gap-3 text-lila-700 dark:text-lila-400 !mt-8 md:!mt-12 bg-lila-500/10 p-4 md:p-6 rounded-2xl md:rounded-3xl border border-lila-500/20 w-full sm:w-fit shadow-glass text-sm sm:text-base">
            <MapPin size={22} className="animate-bounce shrink-0 mt-0.5 sm:mt-0" />
            <span className="font-bold tracking-tight">{t.location}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="liquid-glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-lila-500/10 hover:border-lila-500/40 transition-all duration-700 shadow-xl group"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8 text-lila-600 dark:text-lila-400">
              <div className="p-3 rounded-2xl bg-lila-500/10 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <h3 className="text-base md:text-xl font-black uppercase tracking-widest">{t.eduTitle}</h3>
            </div>
            <ul className="space-y-4 md:space-y-6">
              {[
                { title: t.edu1, sub: t.edu1Sub },
                { title: t.edu2, sub: t.edu2Sub },
                { title: t.edu3, sub: t.edu3Sub }
              ].map((edu, idx) => (
                <li key={idx} className="border-l-4 border-lila-500/30 pl-4 md:pl-6 py-1 md:py-2 group/item hover:border-lila-500 transition-all">
                  <p className="font-black text-base md:text-lg leading-snug text-slate-900 dark:text-slate-100 group-hover/item:text-lila-600 transition-colors">{edu.title}</p>
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-400">{edu.sub}</p>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="liquid-glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-lila-500/10 hover:border-lila-500/40 transition-all duration-700 shadow-xl"
          >
            <h3 className="text-base md:text-xl font-black text-lila-600 dark:text-lila-400 mb-6 md:mb-8 uppercase tracking-widest">{t.langTitle}</h3>
            <div className="space-y-4">
              {[
                { name: t.lang1, lvl: t.lang1Lvl, p: '100%' },
                { name: t.lang2, lvl: t.lang2Lvl, p: '70%' },
                { name: t.lang3, lvl: t.lang3Lvl, p: '20%' }
              ].map((lang, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center gap-3 font-bold text-sm md:text-base">
                    <span className="text-slate-800 dark:text-slate-200">{lang.name}</span>
                    <span className="text-lila-600 dark:text-lila-400 text-[11px] md:text-xs px-2.5 md:px-3 py-1 bg-lila-500/10 rounded-xl border border-lila-500/20 text-right">{lang.lvl}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: lang.p }}
                      transition={{ duration: 1, delay: idx * 0.2 }}
                      className="h-full bg-gradient-to-r from-lila-500 to-violet-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
