
import React from 'react';
import type { FooterTranslation } from '../types';
import { TechText } from './TechIcon';

const Footer: React.FC<{ t: FooterTranslation }> = ({ t }) => {
  return (
    <footer className="pt-10 md:pt-12 pb-safe md:pb-12 border-t border-lila-500/10 text-center">
      <div className="container mx-auto px-4">
        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium">
          © {new Date().getFullYear()} <span className="text-lila-600 dark:text-lila-400 font-bold">Agustín Cervello</span>
          <span className="mx-2 hidden sm:inline-block">·</span>
          <span className="block sm:inline-block mt-1 sm:mt-0"><TechText text={t.builtWith} /></span>
        </p>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-xs italic tracking-wide text-balance max-w-md mx-auto">
          {t.tagline}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
