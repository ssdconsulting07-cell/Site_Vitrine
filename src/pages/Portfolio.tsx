import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, ChevronLeft, ChevronRight,
  Github, Linkedin, Twitter, ExternalLink,
  CheckCircle2, Award, Users, Rocket, Code2,
  Zap, Star, Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM } from '../constants';
import { ServiceCard } from '../components/Cards';

/* ══════════════════════════════════════════════════════
   PORTFOLIO DATA  (remplace par ton import PROJECTS si dispo)
══════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    id: 1,
    title: 'PayTech Dakar',
    category: 'FinTech · Web App',
    desc: 'Plateforme de paiement mobile-first pour le marché sénégalais — onboarding, tableau de bord et API marchands.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    color: 'from-cyan-500/20 to-blue-500/10',
    accent: '#06b6d4',
    result: 'Livré en 6 semaines, +3 000 transactions/jour au lancement.',
    link: '#',
  },
  {
    id: 2,
    title: 'EduTech SN',
    category: 'EdTech · Mobile',
    desc: "Application mobile d'apprentissage pour lycéens sénégalais — cours, quiz, suivi de progression.",
    tags: ['Flutter', 'Firebase', 'Figma'],
    color: 'from-violet-500/20 to-purple-500/10',
    accent: '#8b5cf6',
    result: 'Primée au Hackathon Dakar 2023, +2 500 inscrits en 1 mois.',
    link: '#',
  },
  {
    id: 3,
    title: 'Teranga ERP',
    category: 'Enterprise · Dashboard',
    desc: 'Système de gestion interne pour un groupe sénégalais — RH, stock, facturation, reporting en temps réel.',
    tags: ['Next.js', 'Laravel', 'MySQL'],
    color: 'from-emerald-500/20 to-green-500/10',
    accent: '#10b981',
    result: 'Déployé pour 200+ utilisateurs, temps de traitement réduit de 60%.',
    link: '#',
  },
  {
    id: 4,
    title: 'AgroConnect',
    category: 'AgriTech · Marketplace',
    desc: 'Marketplace B2B connectant producteurs agricoles et acheteurs à l\'échelle ouest-africaine.',
    tags: ['React Native', 'Node.js', 'MongoDB'],
    color: 'from-orange-500/20 to-amber-500/10',
    accent: '#f59e0b',
    result: '350+ agriculteurs inscrits dès la première semaine de lancement.',
    link: '#',
  },
  {
    id: 5,
    title: 'Studio 221',
    category: 'Créatif · Site vitrine',
    desc: 'Site vitrine haut de gamme pour un studio créatif dakarois — animations avancées, galerie immersive.',
    tags: ['Next.js', 'GSAP', 'Tailwind'],
    color: 'from-rose-500/20 to-pink-500/10',
    accent: '#f43f5e',
    result: 'Score Lighthouse 98, mentions dans la presse tech locale.',
    link: '#',
  },
  {
    id: 6,
    title: 'LogiSen',
    category: 'Logistique · SaaS',
    desc: 'SaaS de gestion logistique avec tracking temps réel, dispatch et analytics pour flottes urbaines.',
    tags: ['React', 'Python', 'AWS'],
    color: 'from-sky-500/20 to-cyan-500/10',
    accent: '#0ea5e9',
    result: '12 entreprises clientes en phase bêta, NPS de 72.',
    link: '#',
  },
];

const FILTERS = ['Tous', 'FinTech', 'EdTech', 'Enterprise', 'Mobile', 'Créatif', 'SaaS'];

/* ══════════════════════════════════════════════════════
   TEAM CAROUSEL
══════════════════════════════════════════════════════ */
function TeamCarousel() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1); // 1 = next, -1 = prev
  const total = TEAM.length;

  const go = useCallback((next: number, direction: number) => {
    setDir(direction);
    setActive((next + total) % total);
  }, [total]);

  // Auto-play
  useEffect(() => {
    const t = setInterval(() => go(active + 1, 1), 5000);
    return () => clearInterval(t);
  }, [active, go]);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  const member = TEAM[active];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* Left: big featured card */}
      <div className="relative h-[480px] overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={active}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 card-base p-10 flex flex-col justify-between group"
          >
            {/* Top: avatar + badge */}
            <div className="flex items-start justify-between">
              <div className="relative">
                {member.avatar ? (
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-52 h-52 rounded-5xl object-cover border-2 border-brand-primary/30"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary text-3xl font-black border-2 border-brand-primary/20">
                    {member.name?.[0] ?? '?'}
                  </div>
                )}
                <span className="absolute -bottom-2 -right-2 w-7 h-7 bg-brand-primary rounded-lg flex items-center justify-center">
                  <Star size={12} className="text-white fill-white" />
                </span>
              </div>

              {/* Social links */}
              <div className="flex gap-2">
                {member.github && (
                  <a href={member.github} className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all">
                    <Github size={15} />
                  </a>
                )}
                {member.linkedin && (
                  <a href={member.linkedin} className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all">
                    <Linkedin size={15} />
                  </a>
                )}
                {member.twitter && (
                  <a href={member.twitter} className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all">
                    <Twitter size={15} />
                  </a>
                )}
              </div>
            </div>

            {/* Mid: name + role */}
            <div className="space-y-2 mt-6">
              <p className="text-xs font-black tracking-widest text-brand-primary/60 uppercase">{member.role}</p>
              <h3 className="text-3xl font-bold">{member.name}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed max-w-sm">
                {member.bio ?? "Expert passionné, engagé à livrer des solutions qui font la différence."}
              </p>
            </div>

            {/* Bottom: skills chips */}
            {member.skills && (
              <div className="flex flex-wrap gap-2 mt-6">
                {member.skills.slice(0, 5).map((s: string, i: number) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-semibold">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right: thumbnails + controls */}
      <div className="space-y-6">
        {/* Mini cards */}
        <div className="space-y-3">
          {TEAM.map((m, i) => (
            <motion.button
              key={m.id}
              onClick={() => go(i, i > active ? 1 : -1)}
              whileHover={{ x: 4 }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left ${
                i === active
                  ? 'bg-brand-primary/10 border border-brand-primary/30'
                  : 'bg-[var(--accent)] hover:border-brand-primary/20 border border-transparent'
              }`}
            >
              {m.avatar ? (
                <img src={m.avatar} alt={m.name} className="w-11 h-11 rounded-xl object-cover flex-shrink-0" />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black flex-shrink-0">
                  {m.name?.[0] ?? '?'}
                </div>
              )}
              <div className="min-w-0">
                <p className={`font-bold text-sm truncate ${i === active ? 'text-brand-primary' : ''}`}>{m.name}</p>
                <p className="text-xs text-[var(--muted)] truncate">{m.role}</p>
              </div>
              {i === active && <ChevronRight size={16} className="text-brand-primary ml-auto flex-shrink-0" />}
            </motion.button>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => go(active - 1, -1)}
            className="w-11 h-11 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:border-brand-primary hover:text-brand-primary transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-1.5 flex-1">
            {TEAM.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i, i > active ? 1 : -1)}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'bg-brand-primary w-8' : 'bg-brand-primary/25 w-4'}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(active + 1, 1)}
            className="w-11 h-11 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:border-brand-primary hover:text-brand-primary transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PROJECT CARD
══════════════════════════════════════════════════════ */
function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      viewport={{ once: true }}
      className="card-base overflow-hidden group hover:-translate-y-2 hover:border-brand-primary/40 transition-all"
    >
      {/* Color band */}
      <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} style={{ background: `linear-gradient(90deg, ${project.accent}40, ${project.accent}10)` }} />

      <div className="p-8 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black tracking-widest uppercase mb-1" style={{ color: project.accent }}>
              {project.category}
            </p>
            <h3 className="text-xl font-bold">{project.title}</h3>
          </div>
          <a
            href={project.link}
            className="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all flex-shrink-0 opacity-0 group-hover:opacity-100"
          >
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Desc */}
        <p className="text-[var(--muted)] text-sm leading-relaxed">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="px-2.5 py-1 rounded-lg bg-[var(--accent)] text-[var(--muted)] text-xs font-semibold">
              {tag}
            </span>
          ))}
        </div>

        {/* Result */}
        <div className="flex items-start gap-2.5 pt-2 border-t border-[var(--border)]">
          <CheckCircle2 size={14} className="text-brand-primary flex-shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--muted)] leading-relaxed">{project.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════
   TEAM + PORTFOLIO PAGE
══════════════════════════════════════════════════════ */
const HIGHLIGHTS = [
  { icon: Award,  value: '3',   label: 'Hackathons remportés' },
  { icon: Code2,  value: '10+', label: 'Projets livrés' },
  { icon: Users,  value: 'Équipe', label: 'Expertise complémentaire' },
  { icon: Zap,    value: '24/7',label: 'Support client' },
];

export default function TeamPortfolio() {
  const [filter, setFilter] = useState('Tous');

  const filtered = filter === 'Tous'
    ? PROJECTS
    : PROJECTS.filter(p => p.category.includes(filter));

  return (
    <div className="pb-32 space-y-32">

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
            Équipe & Réalisations
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--foreground)]"
          >
          Allier expertise humaine et{' '}
          <span className="text-brand-primary">excellence technique</span>{' '}
          pour des projets durables.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Une équipe d’ingénieurs logiciels expérimentés, portée par une expertise complémentaire, une douzaine de projets livrés, trois hackathons au compteur.
            Voici ceux qui font SSD Consulting — et ce qu'ils ont construit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/contact" className="btn-primary flex items-center gap-2 group">
              Travailler avec nous
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/services" className="btn-secondary">Nos services</Link>
          </motion.div>
        </div>
      </section>

      {/* ── CHIFFRES CLÉS ────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-base p-8 text-center space-y-4 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary mx-auto group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <p className="text-4xl font-bold text-brand-primary">{value}</p>
              <p className="text-xs font-medium text-[var(--muted)] uppercase tracking-widest">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TEAM CAROUSEL ────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold">L'équipe derrière le code</h2>
            <p className="text-[var(--muted)] text-lg max-w-xl">
              Pas des prestataires — des partenaires. On s'implique dans votre projet comme si c'était le nôtre.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-[var(--muted)] flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            Basés à Dakar · Disponibles 24/7
          </div>
        </div>

        <TeamCarousel />
      </section>

      {/* ── REJOINDRE ─────────────────────────────────────── */}
      <section className="container-max px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-base p-10 md:p-14 bg-brand-primary/5 border-brand-primary/20 flex flex-col md:flex-row items-center gap-10"
        >
          <div className="space-y-4 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase">
              <Rocket size={12} />
              On recrute
            </div>
            <h3 className="text-3xl font-bold">Rejoignez l'aventure SSD</h3>
            <p className="text-[var(--muted)] leading-relaxed max-w-lg">
              Vous êtes passionné par le dev, le design ou l'innovation tech ? On cherche toujours
              des profils solides pour renforcer l'équipe. Envoyez-nous ce que vous avez construit.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Dev Frontend', 'Dev Mobile', 'UI/UX Designer', 'Dev Backend'].map((role, i) => (
                <span key={i} className="px-3 py-1.5 rounded-xl bg-brand-primary/10 text-brand-primary text-xs font-semibold">
                  {role}
                </span>
              ))}
            </div>
          </div>
          <a
            href="mailto:ssdconsulting07@gmail.com"
            className="btn-primary flex items-center gap-2 group flex-shrink-0 text-base px-8 py-4"
          >
            <Mail size={18} />
            Envoyer votre CV
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </section>

      {/* ── SÉPARATEUR ───────────────────────────────────── */}
      <div className="container-max px-6">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-[var(--border)]" />
          <span className="text-xs font-black tracking-widest text-[var(--muted)] uppercase px-4">Nos réalisations</span>
          <div className="flex-1 h-px bg-[var(--border)]" />
        </div>
      </div>

      {/* ── PORTFOLIO ────────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold">Ce qu'on a construit</h2>
            <p className="text-[var(--muted)] text-lg max-w-xl">
              Des projets réels, des résultats concrets. Chaque réalisation est une preuve que l'excellence n'est pas une option.
            </p>
          </div>
          <Link to="/contact" className="btn-secondary flex-shrink-0">Démarrer un projet</Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === f
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30'
                  : 'bg-[var(--accent)] text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[var(--muted)]">
            <p className="text-lg">Aucun projet dans cette catégorie pour l'instant.</p>
          </div>
        )}
      </section>

      {/* ── CTA FINAL ────────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white">
              Votre projet sera<br />la prochaine réalisation.
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Rejoignez les entreprises qui ont fait confiance à SSD Consulting pour transformer leurs idées en produits qui performent.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link
                to="/contact"
                className="bg-white text-brand-primary hover:bg-white/90 px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl inline-flex items-center gap-2 group"
              >
                Démarrer la conversation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all inline-block"
              >
                Voir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}