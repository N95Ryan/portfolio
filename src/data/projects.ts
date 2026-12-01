import type { Project } from '@types/index';

export const projects: Project[] = [

  {
    id: '5',
    name: { en: 'Orbit', fr: 'Orbit' },
    description: {
      en: 'My daily tech briefing, delivered as an iOS widget. Every morning, a scheduled Claude task scans the news for the technologies I use, writes a ~10-minute briefing and commits it to the repo. No server, no database, no hosting bill.',
      fr: 'Ma veille tech quotidienne, livrée sous forme de widget iOS. Chaque matin, une tâche Claude planifiée scanne l\'actualité des technos que j\'utilise, rédige un briefing d\'environ 10 minutes et le commit dans le repo. Pas de serveur, pas de base de données, pas de facture d\'hébergement.',
    },
    technologies: ['Claude', 'Scriptable', 'JSON Schema', 'GitHub'],
    link: 'https://github.com/N95Ryan/orbit',
  },

  {
    id: '1',
    name: {
      en: 'Nimbus',
      fr: 'Nimbus',
    },
    description: {
      en: 'My personal cloud and homelab, running on a UGREEN NAS. RAID 5 storage for my photos and files, private remote access through Tailscale, and Docker to self-host my side-project backends.',
      fr: 'Mon cloud et homelab personnel, sur un NAS UGREEN. Stockage RAID 5 pour mes photos et fichiers, accès à distance privé via Tailscale, et Docker pour auto-héberger les backends de mes side projects.',
    },
    technologies: ['Docker', 'Tailscale', 'RAID 5', 'Btrfs'],
    image: '/images/projects/Nimbus.jpg',
    imageBgColor: '#b7e3fc',
    link: 'https://github.com/N95Ryan/nimbus',
  },

  {
    id: '2',
    name: {
      en: 'Flip',
      fr: 'Flip',
    },
    description: {
      en: 'Judo pocket companion. Free technique library, premium training journal behind a Stripe paywall. Built end-to-end, from the Go API to the App Store.',
      fr: 'Application compagnon pour judokas. Bibliothèque de techniques gratuite, journal d\'entraînement premium derrière un paywall Stripe. Construit de bout en bout, de l\'API Go à l\'App Store.',
    },
    technologies: [
      'Go (chi)',
      'React Native',
      'Expo',
      'TypeScript',
      'Zustand',
      'Neon',
      'Stripe',
      'JWT',
      'Docker',
      'Render',
      'AWS',
      'Terraform',
      'GitHub Actions',
    ],
    image: '/images/projects/Flip.jpg',
    imageBgColor: '#F5F1ED',
    link: 'https://github.com/N95Ryan/Flip',
  },

  {
    id: '3',
    name: {
      en: 'Leaf',
      fr: 'Leaf',
    },
    description: {
      en: 'Markdown notes in your terminal. No app, no cloud, no noise. Just write.',
      fr: 'Des notes markdown dans ton terminal. Pas d\'app, pas de cloud, pas de bruit. Juste écrire.',
    },
    technologies: [
      'Go',
      'Bubble Tea',
      'Lip Gloss',
      'Goldmark',
      'Chroma',
      'GitHub Actions',
    ],
    image: '/images/projects/Leaf.jpg',
    imageBgColor: '#26292C',
    link: 'https://github.com/N95Ryan/leaf',
  },

  {
    id: '4',
    name: {
      en: 'The 8bits Hangman',
      fr: 'The 8bits Hangman',
    },
    description: {
      en: 'A retro hangman game with a proper frontend/backend split. Old school vibe, clean architecture.',
      fr: 'Un jeu de pendu rétro avec une séparation propre frontend/backend. Ambiance old school, architecture propre.',
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Go (Gin)'],
    image: '/images/projects/The-8bits-hangman.jpg',
    imageBgColor: '#F5A662',
    link: 'https://github.com/N95Ryan/the-8bits-hangman',
  },

  // {
  //   id: '1',
  //   name: {
  //     en: 'Midbec Journey',
  //     fr: 'Midbec Journey',
  //   },
  //   description: {
  //     en: 'Solo engineer at a home appliance distributor. Migrating a legacy PHP/Python system to Go/Next.js, managing 2M+ inventory records in production.',
  //     fr: 'Ingénieur solo chez un distributeur d\'électroménager. Migration d\'un système legacy PHP/Python vers Go + Next.js, 2M+ références en production.',
  //   },
  //   technologies: ['Go (Chi)', 'Next.js', 'PostgreSQL'],
  //   image: '/images/projects/Midbec-Journey.jpg',
  //   link: 'https://github.com/N95Ryan/midbec-journey',
  // },
];