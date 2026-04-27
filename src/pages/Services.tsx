import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Globe, Smartphone, Layers, Wrench,
  Monitor, Database, CheckCircle2, Zap, Clock, Shield, ChevronRight,
} from 'lucide-react';
import { SERVICES } from '../constants';
import { ServiceCard } from '../components/Cards';

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const TECH_STACK = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Frontend' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', category: 'Frontend' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'Frontend' },
  { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', category: 'Mobile' },
  { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Mobile' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', category: 'Backend' },
  { name: 'Laravel', logo: 'https://cdn.simpleicons.org/laravel', category: 'Backend' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'Backend' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', category: 'Data' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'Data' },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'DevOps' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'DevOps' },
  { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', category: 'Design' },
  { name: 'Tailwind', logo: 'https://cdn.simpleicons.org/tailwindcss', category: 'Design' },
];
const CATEGORIES = ['Tous', 'Frontend', 'Backend', 'Mobile', 'Data', 'DevOps', 'Design'];

const OFFERINGS_DETAILS = [
  {
    icon: Globe,
    title: 'Sites Web',
    subtitle: 'Vitrine · E-commerce · Landing page',
    points: [
      'Design soigné et responsive mobile-first',
      'SEO technique intégré dès la conception',
      'Performance Core Web Vitals optimisée',
      'CMS headless ou classique selon vos besoins',
    ],
  },
  {
    icon: Smartphone,
    title: 'Applications Mobile & Web',
    subtitle: 'iOS · Android · PWA',
    points: [
      'Flutter ou React Native selon le contexte',
      'Architecture scalable dès le départ',
      'Publication sur App Store et Google Play',
      'Notifications, offline-first, authentification',
    ],
  },
  {
    icon: Layers,
    title: 'UI/UX Design',
    subtitle: 'Recherche · Wireframes · Design system',
    points: [
      'Audit UX de votre solution existante',
      'Wireframes et prototypes interactifs Figma',
      'Design system documenté et maintenable',
      'Tests utilisateurs et itérations rapides',
    ],
  },
  {
    icon: Wrench,
    title: 'Maintenance & Optimisation',
    subtitle: 'Audit · Refonte · Support',
    points: [
      'Audit de performance et de sécurité',
      'Refactoring et mise à jour technique',
      'Support 24/7 et monitoring en production',
      'Documentation et transfert de compétences',
    ],
  },
];

const WHY_US = [
  { icon: Clock,  title: 'Délais tenus',       desc: 'Sprints cadrés, livrables ponctuels. Pas de dates qui glissent.' },
  { icon: Zap,    title: 'Solutions évolutives', desc: 'On code pour aujourd\'hui et pour demain. Scalabilité by design.' },
  { icon: Shield, title: 'Qualité sans compromis', desc: 'Code reviewé, sécurité intégrée, performances mesurées.' },
];

/* ══════════════════════════════════════════════════════
   SERVICES PAGE
══════════════════════════════════════════════════════ */
export default function Services() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filtered = activeCategory === 'Tous'
    ? TECH_STACK
    : TECH_STACK.filter(t => t.category === activeCategory);

  return (
    <div className="space-y-32 pb-32">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-16 pb-8 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-secondary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container-max relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            Notre expertise
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]"
          >
            Des solutions digitales{' '}
            <span className="text-brand-primary">sur mesure.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Sites web, apps mobile, design d'interfaces, maintenance — on couvre l'intégralité
            de votre projet digital avec des technos modernes et une approche orientée résultat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/contact" className="btn-primary flex items-center gap-2 group">
              Demander un devis gratuit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/portfolio" className="btn-secondary">Voir nos réalisations</Link>
          </motion.div>

          {/* Social proof mini */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center items-center gap-6 pt-2 text-sm text-[var(--muted)]"
          >
            {['Devis gratuit & rapide', 'Livraison dans les délais', 'Support post-lancement inclus'].map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-brand-primary" />{item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES CARDS ───────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold">Ce qu'on fait concrètement</h2>
            <p className="text-[var(--muted)] text-lg max-w-xl">
              Chaque service est taillé pour répondre à un besoin précis — pas de package générique,
              pas de solution copiée-collée.
            </p>
          </div>
          <Link to="/contact" className="btn-secondary flex-shrink-0">Nous contacter</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* ── DETAIL OFFRES ────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Dans le détail</h2>
          <p className="text-[var(--muted)] text-lg">
            Ce que vous obtenez concrètement pour chaque domaine d'expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFERINGS_DETAILS.map(({ icon: Icon, title, subtitle, points }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-base p-8 space-y-6 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{title}</h3>
                  <p className="text-xs text-brand-primary/70 font-medium tracking-wide mt-0.5">{subtitle}</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {points.map((p, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                    <ChevronRight size={14} className="text-brand-primary flex-shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TECH STACK ───────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Technologies & outils</h2>
          <p className="text-[var(--muted)] text-lg">
            On sélectionne les technos les plus adaptées — pas les plus en vogue.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30'
                  : 'bg-[var(--accent)] text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
          >
            {filtered.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="card-base p-4 flex flex-col items-center gap-3 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all text-center"
              >
                <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                  <img src={tech.logo} alt={tech.name} className="w-6 h-6 object-contain invert" />
                </div>
                <p className="text-xs font-bold text-[var(--muted)] group-hover:text-brand-primary transition-colors uppercase tracking-wide">
                  {tech.name}
                </p>
                <span className="text-[10px] text-brand-primary/50 font-medium">{tech.category}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── POURQUOI NOUS ────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Pourquoi nous choisir ?</h2>
          <p className="text-[var(--muted)] text-lg">
            Pas des slogans. Des standards qu'on s'impose sur chaque projet, sans exception.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {WHY_US.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-base p-8 flex gap-5 items-start group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold">{title}</h3>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Votre projet mérite<br />le bon partenaire.
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Décrivez-nous votre besoin. On vous revient avec une approche claire,
              un délai réaliste et un devis transparent — sans engagement.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/contact"
                className="bg-white text-brand-primary hover:bg-white/90 px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl inline-flex items-center gap-2 group"
              >
                Démarrer la conversation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/portfolio"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all inline-block"
              >
                Voir nos réalisations
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}