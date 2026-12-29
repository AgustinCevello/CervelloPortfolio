import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import type { HeroTranslation } from '../types';

const Hero: React.FC<{ t: HeroTranslation }> = ({ t }) => {
  return (
    <section id="inicio" className="min-h-[calc(100svh-7rem)] lg:min-h-[85vh] flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mb-8 md:mb-10"
      >
        <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-lila-500/20 liquid-glass p-1.5 shadow-2xl">
          <img
            src="/images/Perfil.jpg"
            alt="Agustín Cervello"
            width="192"
            height="192"
            className="w-full h-full object-cover rounded-full transition-all duration-500"
          />
        </div>        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-8px] md:inset-[-12px] border border-dashed border-lila-500/30 rounded-full"
        />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-[2.5rem] leading-[1.05] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 md:mb-6 tracking-tight text-slate-900 dark:text-white text-balance"
      >
        {t.greeting} <span className="text-gradient">Agustín</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg sm:text-2xl md:text-3xl text-slate-800 dark:text-slate-200 max-w-3xl mb-5 md:mb-10 font-bold leading-snug md:leading-tight text-balance"
      >
        {t.role}
      </motion.p>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-8 md:mb-12 font-medium leading-relaxed"
      >
        {t.description}
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row w-full sm:w-auto max-w-sm sm:max-w-none justify-center gap-3 sm:gap-6 mb-10 md:mb-16"
      >
        <motion.a
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          href="https://drive.google.com/file/d/1_rM77RrcADeriDioE24UMZL_jVQAnum3/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-gradient-to-r from-lila-600 to-violet-700 text-white rounded-2xl font-bold shadow-xl shadow-lila-600/30 transition-all group"
        >
          {t.cvBtn}
          <Download size={22} className="group-hover:translate-y-1 transition-transform" />
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          href="#proyectos"
          className="flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 liquid-glass text-slate-900 dark:text-slate-100 rounded-2xl font-bold hover:bg-lila-500/10 transition-all group border border-slate-300/50 dark:border-white/10"
        >
          {t.projectsBtn}
          <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex items-center gap-4 sm:gap-8"
      >
        {[
          { icon: <SiGithub size={24} />, url: 'https://github.com/AgustinCevello', label: 'Ver perfil de GitHub' },
          { icon: <FaLinkedin size={24} />, url: 'https://www.linkedin.com/in/agustin-cervello-b04b37235/', label: 'Ver perfil de LinkedIn' },
          { icon: <Mail size={24} />, url: 'mailto:aguscervello@gmail.com', label: 'Enviar email' }
        ].map((social, i) => (
          <motion.a
            key={i}
            whileHover={{ y: -6, scale: 1.2 }}
            href={social.url}
            target={social.url.startsWith('http') ? '_blank' : undefined}
            rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="p-3.5 md:p-4 rounded-2xl bg-lila-500/10 text-lila-600 dark:text-lila-400 hover:bg-lila-500/20 transition-all border border-lila-500/20 shadow-sm"
            aria-label={social.label}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>

      {/* Luz en forma de reloj de arena: tres capas con desenfoque creciente hacia afuera */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1.4, ease: 'easeOut' }}
        className="pointer-events-none relative -z-10 w-screen h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px] -mt-6 md:-mt-28 lg:-mt-36 -mb-10 opacity-90 dark:opacity-100"
      >
        <div className="absolute inset-0 animate-hero-glow">
          <svg className="absolute inset-0 w-full h-full blur-[40px] md:blur-[90px]" viewBox="0 0 400 220" preserveAspectRatio="none">
            <path fill="#6d4aff" d="M0,0 C120,62 165,96 200,99 C235,96 280,62 400,0 L400,220 C280,158 235,124 200,121 C165,124 120,158 0,220 Z" />
          </svg>
          <svg className="absolute inset-0 w-full h-full blur-[14px] sm:blur-[22px] md:blur-[35px]" viewBox="0 0 400 220" preserveAspectRatio="none">
            <path fill="#a78bfa" d="M0,38 C130,86 170,101 200,102 C230,101 270,86 400,38 L400,182 C270,134 230,119 200,118 C170,119 130,134 0,182 Z" />
          </svg>
          <svg className="absolute inset-0 w-full h-full blur-[8px] sm:blur-[14px] md:blur-[24px]" viewBox="0 0 400 220" preserveAspectRatio="none">
            <path fill="#ede9fe" d="M0,72 C140,100 178,106 200,106 C222,106 260,100 400,72 L400,148 C260,120 222,114 200,114 C178,114 140,120 0,148 Z" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;