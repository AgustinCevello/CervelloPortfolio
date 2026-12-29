import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Briefcase, 
  Code, 
  Cpu, 
  User, 
  Mail, 
  Sun, 
  Moon,
  Languages,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
  language: 'ES' | 'EN';
  toggleLanguage: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isDarkMode, language, toggleLanguage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const clickNavInProgress = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const translations = {
    ES: {
      inicio: 'Inicio',
      experiencia: 'Experiencia',
      proyectos: 'Proyectos',
      habilidades: 'Habilidades',
      sobremi: 'Sobre mí',
      contacto: 'Contacto'
    },
    EN: {
      inicio: 'Home',
      experiencia: 'Experience',
      proyectos: 'Projects',
      habilidades: 'Skills',
      sobremi: 'About',
      contacto: 'Contact'
    }
  };

  const t = translations[language];

  const navItems = [
    { id: 'inicio', name: t.inicio, esName: translations.ES.inicio, enName: translations.EN.inicio, icon: <Home size={18} />, href: '#inicio' },
    { id: 'experiencia', name: t.experiencia, esName: translations.ES.experiencia, enName: translations.EN.experiencia, icon: <Briefcase size={18} />, href: '#experiencia' },
    { id: 'proyectos', name: t.proyectos, esName: translations.ES.proyectos, enName: translations.EN.proyectos, icon: <Code size={18} />, href: '#proyectos' },
    { id: 'habilidades', name: t.habilidades, esName: translations.ES.habilidades, enName: translations.EN.habilidades, icon: <Cpu size={18} />, href: '#habilidades' },
    { id: 'sobre-mi', name: t.sobremi, esName: translations.ES.sobremi, enName: translations.EN.sobremi, icon: <User size={18} />, href: '#sobre-mi' },
    { id: 'contacto', name: t.contacto, esName: translations.ES.contacto, enName: translations.EN.contacto, icon: <Mail size={18} />, href: '#contacto' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      
      scrollTimeout.current = setTimeout(() => {
        clickNavInProgress.current = false;
      }, 100);

      if (clickNavInProgress.current) return;
      
      const sections = ['inicio', 'experiencia', 'proyectos', 'habilidades', 'sobre-mi', 'contacto'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveItem(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1024) setMobileMenuOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    clickNavInProgress.current = true;
    setActiveItem(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR DESKTOP - Se oculta en móvil */}
      <div className="hidden lg:flex fixed top-6 left-0 right-0 z-50 items-center justify-center gap-4 px-4 pointer-events-none">
        
        {/* NAVEGACIÓN PRINCIPAL (INDICADOR FLUIDO) */}
        <motion.nav
          layout
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 35,
            mass: 1
          }}
          className="liquid-glass flex items-center gap-1 p-1.5 rounded-full border border-lila-500/20 shadow-xl pointer-events-auto"
        >
          {navItems.map((item) => (
            <motion.a
              layout
              key={item.id}
              href={item.href}
              onClick={() => handleNavClick(item.id)}
              className="relative flex items-center justify-center px-4 py-2.5 rounded-full no-underline group"
            >
              <motion.span layout className={`relative z-10 flex items-center justify-center gap-2 font-medium transition-colors duration-200 ${
                activeItem === item.id ? 'text-white' : 'text-slate-600 dark:text-slate-400 hover:text-lila-600 dark:hover:text-lila-400'
              }`}>
                <motion.span layout className="flex items-center justify-center">{item.icon}</motion.span>
                {!scrolled && (
                  <motion.span layout className="hidden md:grid text-[11px] font-bold uppercase tracking-wider leading-none">
                    <span className="col-start-1 row-start-1 invisible" aria-hidden="true">{item.esName}</span>
                    <span className="col-start-1 row-start-1 invisible" aria-hidden="true">{item.enName}</span>
                    <span className="col-start-1 row-start-1 flex justify-center items-center">{item.name}</span>
                  </motion.span>
                )}
              </motion.span>

              {activeItem === item.id && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-gradient-to-r from-lila-600 to-violet-700 rounded-full shadow-lg"
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 35,
                    mass: 1
                  }}
                  style={{ originY: "center" }} 
                />
              )}
            </motion.a>
          ))}
        </motion.nav>

        {/* BOTONES DE CONFIGURACIÓN (IDIOMA Y TEMA) */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="liquid-glass flex items-center gap-2 p-1.5 rounded-full border border-lila-500/20 shadow-xl pointer-events-auto"
        >
          <button
            type="button"
            aria-label={`Cambiar idioma a ${language === 'ES' ? 'inglés' : 'español'}`}
            aria-pressed={language === 'EN'}
            onClick={toggleLanguage}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-400 hover:bg-lila-500/20 hover:text-lila-500 transition-all group"
          >
            <Languages size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="text-[11px] font-bold leading-none" aria-hidden="true">{language}</span>
          </button>

          <div className="w-px h-6 bg-lila-500/20" />

          <button
            type="button"
            aria-label={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            aria-pressed={isDarkMode}
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-400 hover:bg-lila-500/20 hover:text-lila-500 transition-colors"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </motion.div>
      </div>

      {/* NAVBAR MOBILE - Solo se muestra en móvil */}
      <div className="lg:hidden fixed safe-top left-4 right-4 sm:left-6 sm:right-6 z-50 flex items-center justify-between pointer-events-none">
        
        {/* Logo/Botón de menú */}
        <motion.button
          type="button"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="liquid-glass w-11 h-11 flex items-center justify-center rounded-full border border-lila-500/20 shadow-xl pointer-events-auto hover:bg-lila-500/10 transition-all"
        >
          {mobileMenuOpen ? (
            <X size={20} className="text-lila-500" />
          ) : (
            <Menu size={20} className="text-lila-500" />
          )}
        </motion.button>

        {/* Botones de configuración móvil */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="liquid-glass flex items-center gap-1.5 p-1 rounded-full border border-lila-500/20 shadow-xl pointer-events-auto"
        >
          <button
            type="button"
            aria-label={`Cambiar idioma a ${language === 'ES' ? 'inglés' : 'español'}`}
            aria-pressed={language === 'EN'}
            onClick={toggleLanguage}
            className="h-9 px-3 flex items-center gap-1.5 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-400 hover:bg-lila-500/20 hover:text-lila-500 transition-all"
          >
            <Languages size={18} />
            <span className="text-[11px] font-bold leading-none" aria-hidden="true">{language}</span>
          </button>

          <div className="w-px h-5 bg-lila-500/20" />

          <button
            type="button"
            aria-label={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            aria-pressed={isDarkMode}
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-400 hover:bg-lila-500/20 hover:text-lila-500 transition-colors"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </motion.div>
      </div>

      {/* MENÚ MÓVIL DESPLEGABLE */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay oscuro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Panel del menú */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              className="lg:hidden fixed top-0 left-0 bottom-0 w-[min(85vw,320px)] bg-white dark:bg-slate-900 shadow-2xl z-50 overflow-y-auto flex flex-col"
            >
              {/* Header del menú */}
              <div className="px-6 pb-6 pt-[max(1.5rem,env(safe-area-inset-top))] border-b border-lila-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lila-600 to-violet-700 flex items-center justify-center">
                    <Code size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Agustín Cervello</h3>
                    <p className="text-xs text-lila-600">Portfolio</p>
                  </div>
                </div>
              </div>

              {/* Items del menú */}
              <nav className="p-4 flex-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-4 px-4 py-3.5 mb-2 rounded-xl transition-all ${
                      activeItem === item.id
                        ? 'bg-gradient-to-r from-lila-600 to-violet-700 text-white shadow-lg'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-lila-500/10'
                    }`}
                  >
                    <span className={activeItem === item.id ? 'text-white' : 'text-lila-600'}>
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.name}</span>
                  </motion.a>
                ))}
              </nav>

              {/* Footer del menú */}
              <div className="px-6 pt-6 pb-safe border-t border-lila-500/20">
                <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                  © {new Date().getFullYear()} Cervello
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;