import React from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowUpRight } from 'lucide-react';
import { SiGmail, SiWhatsapp, SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import type { ContactTranslation } from '../types';

const Contact: React.FC<{ t: ContactTranslation }> = ({ t }) => {
  const contacts = [
    {
      name: 'Gmail',
      value: 'aguscervello@gmail.com',
      href: 'mailto:aguscervello@gmail.com',
      icon: <SiGmail size={26} />,
      color: 'text-brand-gmail',
      bgColor: 'bg-brand-gmail/10',
      label: t.labels.email
    },
    {
      name: 'WhatsApp',
      value: '+54 9 11 5465-9113',
      href: 'https://wa.me/5491154659113',
      icon: <SiWhatsapp size={26} />,
      color: 'text-brand-whatsapp',
      bgColor: 'bg-brand-whatsapp/10',
      label: t.labels.chat
    },
    {
      name: 'LinkedIn',
      value: 'Agustín Cervello',
      href: 'https://www.linkedin.com/in/agustin-cervello-b04b37235/',
      icon: <FaLinkedin size={26} />,
      color: 'text-brand-linkedin',
      bgColor: 'bg-brand-linkedin/10',
      label: t.labels.connect
    },
    {
      name: 'GitHub',
      value: 'AgustinCevello',
      href: 'https://github.com/AgustinCevello',
      icon: <SiGithub size={26} />,
      color: 'text-slate-900 dark:text-white',
      bgColor: 'bg-slate-500/10',
      label: t.labels.repos
    }
  ];

  return (
    <section id="contacto" className="scroll-mt-32 pb-8 md:pb-24 lg:pb-32">
      <div className="flex flex-col items-center mb-10 md:mb-16 text-center">
        <div className="p-3 md:p-4 rounded-3xl bg-lila-500/15 text-lila-600 dark:text-lila-400 mb-4 md:mb-6" aria-hidden="true">
          <Send className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-slate-100 mb-4 md:mb-6">{t.title}</h2>
        <p className="text-base sm:text-lg md:text-xl text-slate-700 dark:text-slate-400 max-w-2xl font-medium leading-relaxed text-balance">
          {t.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
        {contacts.map((contact, index) => (
          <motion.a
            key={contact.name}
            href={contact.href}
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={`Contactar vía ${contact.name}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -12, scale: 1.05 }}
            className="liquid-glass p-4 sm:p-8 rounded-3xl sm:rounded-[2.5rem] group flex flex-row sm:flex-col items-center gap-4 sm:gap-0 text-left sm:text-center transition-all border border-lila-500/10 hover:border-lila-500/40 shadow-xl hover:shadow-lila-500/10"
          >
            <div className={`p-3.5 sm:p-5 rounded-2xl sm:mb-6 shrink-0 transition-transform group-hover:scale-110 shadow-lg ${contact.bgColor} ${contact.color}`} aria-hidden="true">
              {contact.icon}
            </div>
            <div className="min-w-0 flex-1 sm:flex-none sm:flex sm:flex-col sm:items-center sm:h-full sm:w-full">
            <h3 className="text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400 mb-1 sm:mb-2">
              {contact.name}
            </h3>
            <p className="text-sm font-black text-slate-900 dark:text-slate-100 sm:mb-6 break-words sm:px-2 tracking-tight leading-snug">
              {contact.value}
            </p>
            <div className="hidden sm:flex mt-auto items-center gap-2 text-sm font-black text-lila-600 dark:text-lila-400 uppercase tracking-widest group-hover:text-lila-500 transition-colors">
              {contact.label} <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
            </div>
            <ArrowUpRight size={20} className="sm:hidden shrink-0 text-lila-600 dark:text-lila-400" aria-hidden="true" />
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Contact;