// src/data/techIcons.ts
// Mapa único de tecnologías → ícono + color de marca.
// Lo usan los chips de proyectos, el stack y los textos con <TechText />.
import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs,
  SiPostgresql, SiPrisma, SiTailwindcss, SiVite, SiJest, SiFramer,
  SiSocketdotio, SiOpenai, SiGit, SiGithubactions, SiFigma, SiVercel,
  SiExpress, SiHtml5, SiCss, SiPython, SiPwa, SiMysql
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

export interface TechDef {
  /** Texto a buscar (minúsculas). El orden importa: lo más específico primero. */
  match: RegExp;
  icon: IconType;
  /** Color de marca. `undefined` = usa el color del texto (logos negros como Next u OpenAI). */
  color?: string;
}

export const TECHS: TechDef[] = [
  { match: /react native/,          icon: SiReact,          color: '#61DAFB' },
  { match: /react/,                 icon: SiReact,          color: '#61DAFB' },
  { match: /next(\.js)?/,           icon: SiNextdotjs },
  { match: /typescript/,            icon: SiTypescript,     color: '#3178C6' },
  { match: /javascript/,            icon: SiJavascript,     color: '#F7DF1E' },
  { match: /node(\.js)?/,           icon: SiNodedotjs,      color: '#5FA04E' },
  { match: /express/,               icon: SiExpress },
  { match: /postgres(ql)?/,         icon: SiPostgresql,     color: '#4169E1' },
  { match: /prisma/,                icon: SiPrisma },
  { match: /mysql|^sql$/,           icon: SiMysql,          color: '#4479A1' },
  { match: /tailwind/,              icon: SiTailwindcss,    color: '#06B6D4' },
  { match: /framer/,                icon: SiFramer,         color: '#0055FF' },
  { match: /vite/,                  icon: SiVite,           color: '#646CFF' },
  { match: /jest/,                  icon: SiJest,           color: '#C21325' },
  { match: /websockets?|sse|socket/, icon: SiSocketdotio },
  { match: /openai|llms?/,          icon: SiOpenai },
  { match: /git/,                   icon: SiGit,            color: '#F05032' },
  { match: /ci\/cd/,                icon: SiGithubactions,  color: '#2088FF' },
  { match: /figma|ui\/ux|ux\/ui/,    icon: SiFigma,          color: '#F24E1E' },
  { match: /vercel/,                icon: SiVercel },
  { match: /aws/,                   icon: FaAws,            color: '#FF9900' },
  { match: /html/,                  icon: SiHtml5,          color: '#E34F26' },
  { match: /css/,                   icon: SiCss,            color: '#1572B6' },
  { match: /python/,                icon: SiPython,         color: '#3776AB' },
  { match: /pwa/,                   icon: SiPwa,            color: '#5A0FC8' },
];

export const findTech = (name: string): TechDef | undefined => {
  const n = name.toLowerCase().trim();
  return TECHS.find(t => t.match.test(n));
};

/**
 * Palabras que <TechText /> detecta dentro de un texto corrido.
 * Bordes estrictos para no marcar "digital" como Git o "Nodo" como Node.
 */
export const INLINE_TECH_PATTERN =
  /(?<![\w/])(React(?: Native| 19)?|Next\.js|TypeScript|JavaScript|Node(?:\.js)?|Express|PostgreSQL|Prisma|Tailwind(?: CSS)?|Framer Motion|Vite|Jest|WebSockets?|LLMs?|OpenAI|CI\/CD|Git|Figma|UX\/UI|Vercel|AWS|PWA)(?![\w/])/g;
