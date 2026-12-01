import type { Project } from '@types/index';

export const projects: Project[] = [

  {
    id: '5',
    name: { en: 'Orbit', fr: 'Orbit' },
    description: {
      en: 'My daily tech briefing, delivered as an iOS widget. Every morning, a Claude task scans the news for the tech I use and writes a 10-minute briefing. No server, no database, no hosting bill.',
      fr: 'Ma veille tech quotidienne, livrée en widget iOS. Chaque matin, une tâche Claude scanne l\'actu des technos que j\'utilise et rédige un briefing de 10 minutes. Pas de serveur, pas de base de données, pas de facture d\'hébergement.',
    },
    technologies: ['Claude', 'Scriptable', 'JSON Schema', 'GitHub'],
    image: '/images/projects/Orbit.jpg',
    imageBgColor: '#1c1c1c',
    link: 'https://github.com/N95Ryan/orbit',
  },

  {
    id: '1',
    name: {
      en: 'Nimbus',
      fr: 'Nimbus',
    },
    description: {
      en: 'My personal cloud, running on a UGREEN NAS in RAID 5. My photos and files stay on hardware I own, with private remote access through Tailscale and Docker to self-host my apps.',
      fr: 'Mon cloud perso, sur un NAS UGREEN en RAID 5. Mes photos et mes fichiers restent sur du hardware qui m\'appartient, avec un accès à distance privé via Tailscale et Docker pour self-host mes apps.',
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
      en: 'A pocket companion for judokas. Free technique library, premium training journal behind a Stripe paywall. App Store release in progress.',
      fr: 'Un compagnon de poche pour judokas. Bibliothèque de techniques gratuite, journal d\'entraînement premium derrière un paywall Stripe. Sortie sur l\'App Store en cours.',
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
    imageBgColor: '#28292d',
    link: 'https://github.com/N95Ryan/leaf',
  },

  {
    id: '4',
    name: {
      en: 'The 8bits Hangman',
      fr: 'The 8bits Hangman',
    },
    description: {
      en: 'A retro-themed hangman game. Old school vibe.',
      fr: 'Un jeu de pendu sur le thème rétro. Ambiance old school.',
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