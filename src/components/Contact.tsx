import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Copy, Check } from 'lucide-react';
import { SiGmail, SiWhatsapp, SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import type { ContactTranslation } from '../types';

const EMAIL = 'aguscervello@gmail.com';

/** Copia al portapapeles, con respaldo para navegadores sin la API moderna. */
const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
};

const Contact: React.FC<{ t: ContactTranslation }> = ({ t }) => {
  // copiedKey: qué globito se muestra como "¡Copiado!" (visibilidad).
  // copiedTextKey: qué globito todavía dice "¡Copiado!". Se limpia recién cuando terminó de
  // desvanecerse, así el dato no aparece un instante mientras el globito se oculta.
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedTextKey, setCopiedTextKey] = useState<string | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (textTimer.current) clearTimeout(textTimer.current);
  }, []);

  const TOOLTIP_FADE_MS = 250; // un poco más que la transición del globito (duration-200)

  const handleCopy = async (key: string, value: string) => {
    if (!(await copyText(value))) return;
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (textTimer.current) clearTimeout(textTimer.current);
    setCopiedKey(key);
    setCopiedTextKey(key);
    hideTimer.current = setTimeout(() => {
      setCopiedKey(null);
      textTimer.current = setTimeout(() => setCopiedTextKey(null), TOOLTIP_FADE_MS);
    }, 1800);
  };

  const channels = [
    {
      key: 'gmail',
      name: 'Gmail',
      display: EMAIL,
      copy: EMAIL,
      href: `mailto:${EMAIL}`,
      icon: <SiGmail size={18} />,
      color: 'text-brand-gmail',
      bgColor: 'bg-brand-gmail/10',
    },
    {
      key: 'whatsapp',
      name: 'WhatsApp',
      display: '+54 9 11 5465-9113',
      copy: '+54 9 11 5465-9113',
      href: 'https://wa.me/5491154659113',
      icon: <SiWhatsapp size={18} />,
      color: 'text-brand-whatsapp',
      bgColor: 'bg-brand-whatsapp/10',
    },
    {
      key: 'linkedin',
      name: 'LinkedIn',
      display: 'linkedin.com/in/agustin-cervello-b04b37235',
      copy: 'https://www.linkedin.com/in/agustin-cervello-b04b37235/',
      href: 'https://www.linkedin.com/in/agustin-cervello-b04b37235/',
      icon: <FaLinkedin size={18} />,
      color: 'text-brand-linkedin dark:text-[#3b8fe0]',
      bgColor: 'bg-brand-linkedin/10',
    },
    {
      key: 'github',
      name: 'GitHub',
      display: 'github.com/AgustinCevello',
      copy: 'https://github.com/AgustinCevello',
      href: 'https://github.com/AgustinCevello',
      icon: <SiGithub size={18} />,
      color: 'text-slate-900 dark:text-white',
      bgColor: 'bg-slate-500/10',
    },
  ];

  const emailCopied = copiedTextKey === 'email';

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

      {/* Email destacado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-3 md:gap-4 mb-12 md:mb-16 text-center"
      >
        <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400">
          {t.writeTo}
        </span>
        <a
          href={`mailto:${EMAIL}`}
          className="text-gradient font-black tracking-tight leading-tight text-[clamp(1.6rem,6.5vw,3rem)] hover:opacity-90 transition-opacity"
        >
          aguscervello@<wbr />gmail.com
        </a>
        <button
          type="button"
          onClick={() => handleCopy('email', EMAIL)}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl border border-lila-500/25 text-sm font-bold text-lila-700 dark:text-lila-300 hover:bg-lila-500/10 transition-colors"
        >
          {emailCopied ? <Check size={16} /> : <Copy size={16} />}
          <span aria-live="polite">{emailCopied ? t.copied : t.copyEmail}</span>
        </button>
      </motion.div>

      {/* Píldoras: enlace al canal + botón de copiar + globito con el dato al pasar el mouse */}
      <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
        {channels.map((c, index) => {
          const copied = copiedKey === c.key;
          const showCopiedText = copiedTextKey === c.key;
          const tipId = `tip-${c.key}`;
          return (
            <motion.li
              key={c.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="relative group/pill"
            >
              <div className="liquid-glass flex items-center rounded-full border border-lila-500/15 hover:border-lila-500/40 has-[:focus-visible]:border-lila-500/40 shadow-lg transition-colors">
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-describedby={tipId}
                  className="flex flex-1 min-w-0 items-center gap-3 min-h-[52px] pl-2 pr-3 rounded-full"
                >
                  <span className={`grid place-items-center w-9 h-9 rounded-full shrink-0 ${c.bgColor} ${c.color}`} aria-hidden="true">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-slate-900 dark:text-slate-100 leading-tight">{c.name}</span>
                    {/* En pantallas táctiles no hay hover: el dato se muestra en la píldora */}
                    <span className="block text-xs text-slate-600 dark:text-slate-400 truncate [@media(hover:hover)]:hidden">
                      {c.display}
                    </span>
                  </span>
                </a>
                <span className="w-px h-6 bg-lila-500/20 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => handleCopy(c.key, c.copy)}
                  aria-label={`${t.copy} ${c.name}: ${c.display}`}
                  className="grid place-items-center w-11 h-11 mx-1 rounded-full text-slate-600 dark:text-slate-400 hover:text-lila-600 dark:hover:text-lila-300 hover:bg-lila-500/10 transition-colors shrink-0"
                >
                  {copied ? <Check size={17} className="text-emerald-500" /> : <Copy size={17} />}
                </button>
              </div>

              {/* Globito con el dato: aparece con hover, con foco de teclado (no con clic) y al copiar */}
              <span
                id={tipId}
                role="tooltip"
                className={`pointer-events-none absolute left-1/2 bottom-full z-20 mb-3 -translate-x-1/2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold shadow-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition-all duration-200 ${
                  copied
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-1 [@media(hover:hover)]:group-hover/pill:opacity-100 [@media(hover:hover)]:group-hover/pill:translate-y-0 group-has-[:focus-visible]/pill:opacity-100 group-has-[:focus-visible]/pill:translate-y-0'
                }`}
              >
                <span aria-live="polite">{showCopiedText ? t.copied : c.display}</span>
                <span
                  className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-slate-900 dark:border-t-white"
                  aria-hidden="true"
                />
              </span>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
};

export default Contact;
