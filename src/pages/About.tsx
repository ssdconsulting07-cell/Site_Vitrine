import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Target, Eye, Heart, Users, Rocket, Shield,
  CheckCircle2, ArrowRight, Award, Zap, Code2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ══════════════════════════════════════════════════════
   ANIMATED COUNTER (réutilisé du Home)
══════════════════════════════════════════════════════ */
function useCounter(target: number, duration = 1600, active = false): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);
  return count;
}

interface StatItemProps { value: string; label: string; index: number; inView: boolean }
function StatItem({ value, label, index, inView }: StatItemProps) {
  const num = parseInt(value.replace(/\D/g, ''), 10);
  const suf = value.replace(/\d/g, '');
  const c = useCounter(num, 1600, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12 }}
      className="text-center space-y-2"
    >
      <h3 className="text-4xl md:text-5xl font-bold text-brand-primary tabular-nums">
        {inView ? c : 0}{suf}
      </h3>
      <p className="text-sm font-medium text-[var(--muted)] uppercase tracking-widest">{label}</p>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const STATS = [
  { value: '10+', label: 'Projets livrés' },
  { value: '3',   label: 'Hackathons' },
  { value: '4',   label: 'Experts tech' },
  { value: '24/7', label: 'Support client' },
];

const VALUES = [
  { icon: Rocket,  title: 'Innovation',    desc: 'Nous explorons les nouvelles technologies pour vous offrir le meilleur du marché.' },
  { icon: Heart,   title: 'Passion',       desc: "On aime ce qu'on fait, et ça se voit dans chaque détail livré." },
  { icon: Shield,  title: 'Intégrité',     desc: 'Transparence et respect des engagements au cœur de notre ADN.' },
  { icon: Users,   title: 'Collaboration', desc: 'On travaille main dans la main avec vous à chaque étape du projet.' },
];

const TIMELINE = [
  {
    year: '2021',
    title: 'Les bancs de la fac',
    desc: "Tout commence à l'université. Des amis passionnés, des nuits blanches sur des projets communs et une envie partagée : coder des choses qui comptent.",
  },
  {
    year: '2022',
    title: 'Les premiers hackathons',
    desc: "Trois hackathons. Trois occasions de transformer des idées en produits en 48h. On revient avec des médailles — et la certitude qu'on peut faire ça pour de vrai. ",
  },
  {
    year: '2023',
    title: 'Les premiers clients',
    desc: "Premiers projets freelance, premières livraisons, premiers retours clients positifs. L'envie de structurer tout ça devient inévitable.",
  },
  {
    year: '2024',
    title: 'SSD Consulting naît',
    desc: "On fonde officiellement SSD Consulting. Une équipe de 4 experts, une mission claire : être le partenaire digital de référence au Sénégal.",
  },
];

const TEAM_HIGHLIGHTS = [
  { icon: Code2, label: 'Stack moderne', desc: 'React, Node, Flutter, Python — on maîtrise les technos qui comptent.' },
  { icon: Award, label: 'Reconnus',      desc: "3 hackathons, autant de podiums. L'excellence n'est pas un accident." },
  { icon: Zap,   label: 'Réactifs',      desc: "Disponibles 24/7, réponse en moins d'une heure sur chaque urgence." },
];

/* ══════════════════════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════════════════════ */
export default function About() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsInView(true); },
      { threshold: 0.4 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="space-y-32 pb-32">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-16 pb-8 px-6 overflow-hidden">
        {/* Ambient blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-secondary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container-max relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            Notre histoire & mission
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--foreground)]"
          >
            Qui est{' '}
            <span className="text-brand-primary">SSD Consulting</span> ?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Sen Solutions Digital Consulting est née de la complicité d'amis d'université réunis par un même objectif :
            apporter l'excellence technologique au service des entreprises sénégalaises et au-delà.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/contact" className="btn-primary flex items-center gap-2 group">
              Démarrer un projet
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/portfolio" className="btn-secondary">Rencontrer l'équipe</Link>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="container-max px-6" ref={statsRef}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <StatItem key={i} {...s} index={i} inView={statsInView} />
          ))}
        </div>
      </section>

      {/* ── MISSION & VISION ─────────────────────────────── */}
      <section className="container-max px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-base p-10 space-y-6 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
        >
          <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <Target size={28} />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-black tracking-widest text-brand-primary/50 uppercase">01 — Mission</span>
            <h3 className="text-2xl font-bold">Notre Mission</h3>
          </div>
          <p className="text-[var(--muted)] leading-relaxed">
            Accompagner nos clients dans la création de solutions digitales innovantes, performantes et durables.
            On ne se contente pas de coder — on crée de la valeur, on transforme des idées en produits qui fonctionnent.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-base p-10 space-y-6 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
        >
          <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <Eye size={28} />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-black tracking-widest text-brand-primary/50 uppercase">02 — Vision</span>
            <h3 className="text-2xl font-bold">Notre Vision</h3>
          </div>
          <p className="text-[var(--muted)] leading-relaxed">
            Devenir le partenaire technologique de référence en Afrique de l'Ouest — reconnu pour la qualité de son code,
            son éthique de travail et l'impact transformateur de ses solutions numériques.
          </p>
        </motion.div>
      </section>

      {/* ── HISTOIRE TIMELINE ────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Notre Histoire</h2>
          <p className="text-[var(--muted)] text-lg">
            Pas une startup sortie de nulle part — une équipe forgée sur des années de projets, de défis et de complicité.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-brand-primary/20 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                  i % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Year bubble — centre */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-primary text-white font-bold text-xs items-center justify-center z-10 shadow-lg shadow-brand-primary/30">
                  {item.year}
                </div>

                {/* Content — alternate sides */}
                <div className={`${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'}`}>
                  <div className="card-base p-8 space-y-3 hover:border-brand-primary/40 hover:-translate-y-1 transition-all">
                    <div className="flex items-center gap-3 md:hidden">
                      <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl">{item.title}</h3>
                    <p className="text-[var(--muted)] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Empty col for alternating layout */}
                {i % 2 === 0 && <div className="hidden md:block" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALEURS ──────────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Nos valeurs fondamentales</h2>
          <p className="text-[var(--muted)] text-lg">
            Ce qui nous guide au quotidien dans chaque ligne de code et chaque interaction client.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-base p-8 text-center space-y-4 group hover:-translate-y-1 hover:border-brand-primary/40 transition-all"
            >
              <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary mx-auto group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={26} />
              </div>
              <h4 className="font-bold text-lg">{title}</h4>
              <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CONVICTION + TEAM HIGHLIGHTS ─────────────────── */}
      <section className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* Conviction card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-base p-10 md:p-14 bg-brand-primary/5 border-brand-primary/20 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-primary/10 rounded-full -mr-20 -mt-20 blur-2xl group-hover:bg-brand-primary/20 transition-colors" />
            <div className="relative z-10 space-y-6">
              <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                <Rocket size={28} />
              </div>
              <h3 className="text-2xl font-bold">Notre conviction</h3>
              <p className="text-[var(--muted)] leading-relaxed text-lg">
                "La technologie n'est pas une fin en soi. Ce qui compte, c'est ce qu'elle permet à votre business de faire
                — mieux, plus vite, à plus grande échelle. C'est pourquoi on commence toujours par comprendre votre métier
                avant de parler de code."
              </p>
              <p className="font-bold text-brand-primary text-sm">
                <i>— L'équipe Sen Solution Digitale Consulting —</i>
              </p>
            </div>
          </motion.div>

          {/* Team highlights */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="card-base p-8 space-y-2">
              <h3 className="text-xl font-bold">Une équipe, pas des prestataires</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed">
                Basés à Dakar, 4 experts complémentaires — design, frontend, backend, mobile.
                On s'implique dans votre projet comme si c'était le nôtre.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {TEAM_HIGHLIGHTS.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card-base p-6 space-y-3 group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
                >
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-bold text-sm">{label}</h4>
                  <p className="text-[var(--muted)] text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="card-base p-6 space-y-3">
              {[
                'Approche sur mesure, pas de solutions génériques',
                'Code propre, maintenable et évolutif',
                'Communication directe, sans jargon inutile',
                'Basés à Dakar, disponibles 24/7',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-primary flex-shrink-0" size={18} />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Prêt à construire<br />quelque chose de grand ?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Rencontrons-nous. On parle de votre projet, on vous dit comment on peut vous aider — sans engagement, sans jargon.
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
                Voir l'équipe
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}