import { TeamMember, Project, Service } from './types';

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Modou Ndiaye',
    role: 'CTO & DevOps Engineer',
    skills: [
      'Leadership Technique',
      'Cloud Engineering',
      'Innovation Digitale'
    ],
    bio: 'Passionné par la technologie et l’innovation, Modou guide la stratégie technique de SSD Consulting en développant des solutions modernes, automatisées et pensées pour la croissance.',
    avatar: '/modoundiaye.jpeg'
  },
  {
    id: '2',
    name: 'Ndongo Mbathie',
    role: 'Développeur Backend',
    skills: ['Laravel', 'Node.js', 'PostgreSQL'],
    bio: 'Expert en architecture serveur et en gestion de bases de données complexes.',
    avatar: '/ndongombathie.jpeg'
  },
  {
    id: '3',
    name: 'Aliou Dramé',
    role: 'Développeur Mobile',
    skills: ['Flutter', 'React Native', 'Swift'],
    bio: 'Spécialiste de la création d\'applications mobiles fluides et performantes.',
    avatar: '/aliounedrame.jpeg'
  },
  {
    id: '4',
    name: 'Mamadou Ndiaye',
    role: 'Développeur Frontend',
    skills: ['React', 'Tailwind CSS', 'TypeScript'],
    bio: 'Expert en création d\'interfaces web modernes et réactives.',
    avatar: '/mamadoundiaye.jpeg' // pas d’image → fallback auto 👍
  },
  {
    id: '5',
    name: 'Malick Diallo',
    role: 'UI/UX Designer',
    skills: ['Figma', 'Adobe XD', 'Prototypage'],
    bio: 'Passionné par la création d\'interfaces intuitives et d\'expériences utilisateur mémorables.',
    avatar: '/malickdiallo.jpeg'
  },
  {
    id: '6',
    name: 'Malick Niang',
    role: 'Développeur Fullstack',
    skills: ['Node.js', 'React', 'MongoDB'],
    bio: 'Développeur polyvalent capable de gérer des projets de bout en bout.',
    avatar: '/malickniang.jpeg'
  },
  {
    id: '7',
    name: 'Atta Fall',
    role: 'Spécialiste QA & Intégration',
    skills: ['Testing', 'CI/CD', 'Performance'],
    bio: 'Garant de la qualité et de la performance de toutes nos solutions digitales.',
    avatar: '/attafall.jpeg'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'web',
    title: 'Développement Web',
    description: 'Sites vitrines, E-commerce et Applications Web sur mesure.',
    icon: 'Globe',
    details: [
      'Sites vitrines modernes',
      'Plateformes E-commerce robustes',
      'Applications web complexes (SaaS)'
    ],
    technologies: ['React', 'Next.js', 'Laravel', 'Node.js']
  },
  {
    id: 'mobile',
    title: 'Applications Mobiles',
    description: 'Solutions natives et hybrides pour Android et iOS.',
    icon: 'Smartphone',
    details: [
      'Applications Android & iOS',
      'Développement Flutter / React Native',
      'Expérience utilisateur mobile optimisée'
    ],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin']
  },
  {
    id: 'desktop',
    title: 'Logiciels Desktop',
    description: 'Solutions métiers performantes pour Windows, Mac et Linux.',
    icon: 'Monitor',
    details: [
      'Logiciels de gestion',
      'Outils d\'automatisation',
      'Applications cross-platform'
    ],
    technologies: ['Electron', 'C#', 'Java']
  },
  {
    id: 'design',
    title: 'Design & Branding',
    description: 'Création d\'identités visuelles et d\'interfaces UI/UX.',
    icon: 'Palette',
    details: [
      'Design UI/UX intuitif',
      'Création de logos et chartes graphiques',
      'Identité visuelle complète'
    ],
    technologies: ['Figma', 'Adobe Creative Suite']
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    description: 'Hébergement, mises à jour et support technique continu.',
    icon: 'Settings',
    details: [
      'Correction de bugs et optimisations',
      'Mises à jour de sécurité',
      'Hébergement et infogérance'
    ],
    technologies: ['AWS', 'DigitalOcean', 'Docker']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Shop Senegal',
    description: 'Une plateforme e-commerce complète avec gestion des stocks et paiements locaux.',
    technologies: ['Laravel', 'Vue.js', 'MySQL'],
    image: 'https://picsum.photos/seed/project1/800/600'
  },
  {
    id: '2',
    title: 'SSD Fleet Management',
    description: 'Application mobile de suivi de flotte en temps réel pour une entreprise de logistique.',
    technologies: ['Flutter', 'Firebase'],
    image: 'https://picsum.photos/seed/project2/800/600'
  },
  {
    id: '3',
    title: 'EduTech Portal',
    description: 'Portail éducatif permettant la gestion des cours et des examens en ligne.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: 'https://picsum.photos/seed/project3/800/600'
  }
];
