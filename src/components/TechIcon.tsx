// src/components/TechIcon.tsx
import React from 'react';
import { Code } from 'lucide-react';
import type { IconType } from 'react-icons';
import { findTech, INLINE_TECH_PATTERN } from '../data/techIcons';

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
  /** true = color de marca; false = hereda el color del texto (currentColor). */
  brand?: boolean;
}

/** Ícono de una tecnología por nombre ("React", "Node.js", "PostgreSQL"...). */
export const TechIcon: React.FC<TechIconProps> = ({ name, size = 16, className = '', brand = true }) => {
  const tech = findTech(name);
  if (!tech) return <Code size={size} className={className} aria-hidden="true" />;
  const Icon = tech.icon;
  return (
    <Icon
      size={size}
      className={`shrink-0 ${className}`}
      style={brand && tech.color ? { color: tech.color } : undefined}
      aria-hidden="true"
      focusable="false"
    />
  );
};

/**
 * Íconos de un nombre compuesto, uno por tecnología: "React 19 / Next.js" → React y Next.js.
 * Las partes sin ícono propio ("UI", "API") se omiten y los repetidos se muestran una vez.
 */
export const TechIcons: React.FC<TechIconProps> = ({ name, size = 16, className = '', brand = true }) => {
  const seen = new Set<IconType>();
  const parts = name
    .split(/\s+\/\s+/)
    .filter((part) => {
      const tech = findTech(part);
      if (!tech || seen.has(tech.icon)) return false;
      seen.add(tech.icon);
      return true;
    });

  if (parts.length < 2) return <TechIcon name={name} size={size} className={className} brand={brand} />;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {parts.map((part) => (
        <TechIcon key={part} name={part} size={size} brand={brand} />
      ))}
    </span>
  );
};

/**
 * Renderiza un texto e inserta el ícono delante de cada tecnología que nombra.
 * Ej: "Hecho con React y café" → "Hecho con [⚛] React y café".
 */
export const TechText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_TECH_PATTERN)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <span key={start} className="inline-flex items-center gap-[0.3em] whitespace-nowrap font-semibold">
        <TechIcon name={m[0]} size={15} className="translate-y-[0.5px]" />
        {m[0]}
      </span>
    );
    last = start + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <span className={className}>{parts}</span>;
};
