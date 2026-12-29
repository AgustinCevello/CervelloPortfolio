// src/data/projects.ts
import type { ProjectsTranslation } from '../types';

const images = {
  renuevo: '/images/projects/renuevo.webp',
  vr3d: '/images/projects/vr3d.webp',
  julivai: '/images/projects/julivai.webp',
  sembrar: '/images/projects/sembrar.webp',
};

export const projectsData: Record<'ES' | 'EN', ProjectsTranslation> = {
  ES: {
    title: 'Mis Proyectos',
    visit: 'Visitar sitio',
    items: [
      {
        title: 'Renuevo de Vida',
        description: 'Espacio de comunidad y recursos cristianos enfocado en el crecimiento espiritual.',
        techs: ['React', 'Tailwind', 'Framer Motion'],
        url: 'https://www.renuevodevida.com.ar/',
        image: images.renuevo,
      },
      {
        title: 'VR3D Ingeniería',
        description: 'Estudio de ingeniería enfocado en construcción sustentable y energía solar.',
        techs: ['React', 'TypeScript', 'Vite'],
        url: 'https://vr3d.com.ar/',
        image: images.vr3d,
      },
      {
        title: 'Julieta Vai',
        description: 'Portfolio personal profesional mostrando identidad y proyectos de desarrollo.',
        techs: ['React', 'Framer Motion', 'Tailwind'],
        url: 'https://julivai.netlify.app/',
        image: images.julivai,
      },
      {
        title: 'Sembrar La Palabra',
        description: 'Plataforma dedicada a la difusión de recursos y estudios bíblicos.',
        techs: ['React', 'Node', 'PostgreSQL'],
        url: 'https://sembrarlapalabra.netlify.app/',
        image: images.sembrar,
      },
    ],
  },
  EN: {
    title: 'My Projects',
    visit: 'Visit site',
    items: [
      {
        title: 'Renuevo de Vida',
        description: 'Community space and Christian resources focused on spiritual growth.',
        techs: ['React', 'Tailwind', 'Framer Motion'],
        url: 'https://www.renuevodevida.com.ar/',
        image: images.renuevo,
      },
      {
        title: 'VR3D Ingeniería',
        description: 'Engineering studio focused on sustainable construction and solar energy.',
        techs: ['React', 'TypeScript', 'Vite'],
        url: 'https://vr3d.com.ar/',
        image: images.vr3d,
      },
      {
        title: 'Julieta Vai',
        description: 'Professional personal portfolio showing her identity and work.',
        techs: ['React', 'Framer Motion', 'Tailwind'],
        url: 'https://julivai.netlify.app/',
        image: images.julivai,
      },
      {
        title: 'Sembrar La Palabra',
        description: 'Platform for sharing Bible study resources.',
        techs: ['React', 'Node', 'PostgreSQL'],
        url: 'https://sembrarlapalabra.netlify.app/',
        image: images.sembrar,
      },
    ],
  },
};
