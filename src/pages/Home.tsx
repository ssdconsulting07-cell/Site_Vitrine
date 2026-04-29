import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Rocket, Shield, CheckCircle2,
  Globe, Smartphone, Layers, Wrench,
  MessageSquare, Code, Clock, TrendingUp,
  Users, Award, Star, ChevronDown, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ══════════════════════════════════════════════════════════════════
   PARTICLE NETWORK CANVAS
══════════════════════════════════════════════════════════════════ */
interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
}

const ParticleNetwork: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const particles = useRef<Particle[]>([]);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      particles.current = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Get brand color from CSS var (fallback to a teal)
      const brand = getComputedStyle(document.documentElement)
        .getPropertyValue('--brand-primary').trim() || '#06b6d4';

      particles.current.forEach(p => {
        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse repulsion
        const dx = p.x - mouse.current.x;
        const dy = p.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.x += (dx / dist) * 1.2;
          p.y += (dy / dist) * 1.2;
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${brand}55`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const a = particles.current[i];
          const b = particles.current[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 120;
          if (d < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `${brand}${Math.floor((1 - d / maxDist) * 40).toString(16).padStart(2, '0')}`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      rafId.current = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => { mouse.current = { x: -9999, y: -9999 }; };

    resize();
    draw();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-auto opacity-60"
    />
  );
};

/* ══════════════════════════════════════════════════════════════════
   TYPEWRITER TERMINAL
══════════════════════════════════════════════════════════════════ */
const LINES = [
  { text: '$ ssd init my-project',        color: 'text-brand-primary' },
  { text: '> Analyse du besoin client...', color: 'text-[var(--muted)]' },
  { text: '> Architecture définie',        color: 'text-green-400' },
  { text: '> Design system en place',      color: 'text-green-400' },
  { text: '> Développement lancé...',      color: 'text-[var(--muted)]' },
  { text: '> Tests passés : 42/42',        color: 'text-green-400' },
  { text: '> Déploiement en production',   color: 'text-green-400' },
  { text: '✓ Projet livré avec succès',    color: 'text-brand-primary font-bold' },
];

const CHAR_SPEED = 38;   // ms per char
const LINE_PAUSE = 320;  // ms between lines

const Terminal: React.FC = () => {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (currentLine >= LINES.length) { setDone(true); return; }

    const line = LINES[currentLine].text;

    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev];
          next[currentLine] = (next[currentLine] ?? '') + line[currentChar];
          return next;
        });
        setCurrentChar(c => c + 1);
      }, CHAR_SPEED);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, LINE_PAUSE);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, done]);

  // Restart loop
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      setDisplayed([]);
      setCurrentLine(0);
      setCurrentChar(0);
      setDone(false);
    }, 3000);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <div className="hidden lg:block w-full max-w-md">
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="rounded-2xl overflow-hidden border border-[var(--border)] shadow-2xl bg-[var(--card)]"
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[var(--accent)] border-b border-[var(--border)]">
          <span className="w-3 h-3 rounded-full bg-red-400/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <span className="w-3 h-3 rounded-full bg-green-400/80" />
          <span className="ml-3 text-xs text-[var(--muted)] font-mono">ssd-cli zsh</span>
        </div>

        {/* Body */}
        <div className="p-5 font-mono text-sm space-y-1.5 min-h-[220px]">
          {LINES.map((line, i) => (
            <div key={i} className={`${line.color} leading-relaxed`}>
              {displayed[i] ?? ''}
              {/* Blinking cursor on active line */}
              {i === currentLine && !done && (
                <span className="inline-block w-2 h-4 bg-brand-primary ml-0.5 align-middle animate-pulse" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
══════════════════════════════════════════════════════════════════ */
function useCounter(target: number, duration: number = 1600, active: boolean = false): number {
  const [count, setCount] = useState<number>(0);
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

interface StatItemProps { value: string; label: string; index: number; inView: boolean; }
function StatItem({ value, label, index, inView }: StatItemProps) {
  // Détecte si c'est le format spécial 24/7
  const isTimeFormat = value.includes('/');
  
  // Si c'est 24/7, on anime seulement le "24", sinon on garde la logique habituelle
  const targetNum = isTimeFormat 
    ? parseInt(value.split('/')[0], 10) 
    : parseInt(value.replace(/\D/g, ''), 10);

  const suffix = isTimeFormat 
    ? `/${value.split('/')[1]}` 
    : value.replace(/\d/g, '');

  const c = useCounter(targetNum, 1600, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12 }}
      className="text-center space-y-2"
    >
      <h3 className="text-4xl md:text-5xl font-bold text-brand-primary tabular-nums">
        {inView ? c : 0}{suffix}
      </h3>
      <p className="text-sm font-medium text-[var(--muted)] uppercase tracking-widest">
        {label}
      </p>
    </motion.div>
  );
}


/* ══════════════════════════════════════════════════════════════════
   STATIC DATA
══════════════════════════════════════════════════════════════════ */
const STATS = [
  { value: '10+', label: 'Projets livrés' },
  { value: '3',   label: 'Hackathons' },
  { value: '7',   label: 'Experts tech' },
  { value: '24/7', label: 'Support client' },
];

const CLIENT_TYPES = [
  { icon: TrendingUp, label: 'Startups',      desc: 'Vous avez une idée, on la rend réelle.' },
  { icon: Users,      label: 'PME',            desc: 'Digitalisez vos process, gagnez en efficacité.' },
  { icon: Rocket,     label: 'Entrepreneurs',  desc: 'Votre premier produit digital, bien fait dès le départ.' },
  { icon: Award,      label: 'Organisations',  desc: 'Des outils adaptés à votre structure et vos contraintes.' },
];

const OFFERINGS = [
  { icon: Globe,      title: 'Sites Web',                  desc: 'Vitrines et e-commerce conçus pour convertir. Design soigné, SEO intégré, performances optimales.' },
  { icon: Smartphone, title: 'Applications Mobile & Web',  desc: "De l'idée au store : iOS, Android et web progressives, robustes et prêtes à scaler." },
  { icon: Layers,     title: 'UI/UX Design',               desc: "Interfaces modernes centrées sur vos utilisateurs. Agréables à utiliser, faciles à comprendre." },
  { icon: Wrench,     title: 'Optimisation & Maintenance',  desc: "Votre solution existante peut faire mieux. On l'audite, l'améliore et assure sa continuité." },
];

const PROCESS = [
  { icon: MessageSquare, step: '01', title: 'Comprendre votre besoin', desc: "On écoute d'abord. Objectifs, contraintes, cible tout est cadré avant d'écrire la première ligne de code." },
  { icon: Layers,        step: '02', title: 'Concevoir la solution',   desc: 'Design, architecture, choix des technos tout est validé avec vous avant de lancer le développement.' },
  { icon: Code,          step: '03', title: 'Développer & Tester',     desc: 'Sprints cadrés, livrables réguliers, tests rigoureux. Vous suivez en temps réel.' },
  { icon: Rocket,        step: '04', title: 'Déployer & Accompagner',  desc: 'Mise en production, formation, suivi post-lancement. On reste à vos côtés bien après la livraison.' },
];

const COMMITMENTS = [
  { icon: Clock,  title: 'Délais tenus',               desc: 'Des sprints planifiés, des livrables ponctuels. Pas de délais qui glissent.' },
  { icon: Zap,    title: 'Solutions évolutives',        desc: "On code pour aujourd'hui et pour demain. Scalabilité by design, pas en option." },
  { icon: Users,  title: 'Partenaire, pas prestataire', desc: "On s'investit dans votre succès long terme. Votre croissance est notre métrique." },
  { icon: Shield, title: 'Qualité sans compromis',      desc: 'Code reviewé, sécurité intégrée, performances mesurées. Chaque détail compte.' },
];

const TESTIMONIALS = [
  { name: 'Aminata Diallo', role: 'CEO, FinTech Dakar',    rating: 5, text: "SSD Consulting a livré notre plateforme de paiement en 6 semaines. La qualité est irréprochable et l'équipe reste disponible bien après le lancement." },
  { name: 'Moussa Sarr',    role: 'DSI, Groupe Teranga',   rating: 5, text: "Ils ont transformé nos contraintes métier complexes en fonctionnalités claires et bien pensées. Un vrai partenaire, pas un simple sous-traitant." },
  { name: 'Fatou Ndiaye',   role: 'Fondatrice, EduTech SN', rating: 5, text: "Notre application a été saluée au dernier hackathon de Dakar. SSD a compris notre vision dès le premier échange et l'a rendue réelle." },
];

/* ══════════════════════════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════════════════════════ */
export default function Home() {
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

  const [activeT, setActiveT] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveT(p => (p + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-32 pb-32">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 overflow-hidden">

        {/* Particle network background */}
        <ParticleNetwork />

        {/* Ambient blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-secondary/5 rounded-full blur-[100px]" />
        </div>

        {/* Content two columns on large screens */}
        <div className="container-max relative z-10 flex flex-col lg:flex-row items-center gap-16">

          {/* Left: text */}
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
              Votre partenaire digital au Sénégal
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--foreground)]"
            >
              De l'idée au produit,{' '}
              <span className="text-brand-primary">on s'en charge.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-[var(--muted)] text-lg md:text-xl max-w-xl leading-relaxed"
            >
              Sen Solution Digitale Consulting conçoit et développe les solutions digitales des entreprises,
              startups et entrepreneurs qui veulent aller vite, aller loin et ne pas s'y reprendre à deux fois.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link to="/contact" className="btn-primary flex items-center gap-2 group">
                Démarrer un projet
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-secondary">Voir nos services</Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[var(--muted)]"
            >
              {['Devis gratuit & rapide', 'Suivi post-livraison inclus', 'Solutions 100 % sur mesure'].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-brand-primary" />{item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: terminal */}
          <Terminal />
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[var(--muted)] z-10"
        >
        </motion.div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section className="container-max px-6" ref={statsRef}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s, i) => <StatItem key={i} {...s} index={i} inView={statsInView} />)}
        </div>
      </section>

      {/* ── CE QU'ON FAIT ─────────────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Ce qu'on fait concrètement</h2>
            <p className="text-[var(--muted)] max-w-xl text-lg">
              Sites web, apps mobile, design d'interfaces, refonte de solutions on couvre l'intégralité de votre projet digital.
            </p>
          </div>
          <Link to="/services" className="btn-secondary flex-shrink-0">Voir tout</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFERINGS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="card-base p-8 flex gap-6 items-start group hover:border-brand-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── POUR QUI ──────────────────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">On travaille avec qui ?</h2>
          <p className="text-[var(--muted)] text-lg">
            Que vous lanciez votre premier produit ou digitalisiez une activité existante, on a l'expérience qu'il faut.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENT_TYPES.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="card-base p-8 text-center space-y-4 group hover:-translate-y-1 hover:border-brand-primary/40 transition-all"
            >
              <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary mx-auto group-hover:scale-110 transition-transform">
                <Icon size={26} />
              </div>
              <h3 className="font-bold text-lg">{label}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── COMMENT ON TRAVAILLE ──────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Comment on travaille</h2>
          <p className="text-[var(--muted)] text-lg">
            Un processus clair, de la première conversation au suivi post-lancement. Vous savez toujours où en est votre projet.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map(({ icon: Icon, step, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="card-base p-8 space-y-5 group hover:-translate-y-1 transition-transform"
            >
              <span className="text-xs font-black tracking-widest text-brand-primary/40">{step}</span>
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── QUI SOMMES-NOUS ───────────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold">Qui sommes-nous ?</h2>
            <p className="text-[var(--muted)] text-lg leading-relaxed">
              SSD Consulting (Sen Solutions Digital Consulting) est une startup technologique née de la complicité
              d'amis d'université. Ce qui nous différencie ? On ne se positionne pas comme prestataire ponctuel —
              on s'implique comme un vrai partenaire digital, du premier cahier des charges à l'évolution long terme de votre produit.
            </p>
            <p className="text-[var(--muted)] text-lg leading-relaxed">
              Notre mission : vous aider à digitaliser vos activités, gagner en efficacité, améliorer votre visibilité
              et développer votre business grâce à la technologie.
            </p>
            <div className="space-y-3">
              {[
                'Approche sur mesure, pas de solutions génériques',
                'Code propre, maintenable et évolutif',
                'Communication directe, sans jargon inutile',
                'Basés à Dakar, disponibles 24/7',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-primary flex-shrink-0" size={20} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-brand-primary font-bold hover:underline">
              Notre histoire & notre équipe <ArrowRight size={18} />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="card-base p-12 md:p-16 bg-brand-primary/5 border-brand-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-primary/20 transition-colors" />
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                  <Rocket size={32} />
                </div>
                <h3 className="text-3xl font-bold">Notre conviction</h3>
                <p className="text-[var(--muted)] leading-relaxed">
                  "La technologie n'est pas une fin en soi. Ce qui compte, c'est ce qu'elle permet à votre
                  business de faire mieux, plus vite, à plus grande échelle. C'est pourquoi on commence
                  toujours par comprendre votre métier avant de parler de code."
                </p>
                <p className="font-bold text-brand-primary"><i>L'équipe Sen Solution Digitale Consulting </i></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENTS ───────────────────────────────────────────── */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Nos engagements</h2>
          <p className="text-[var(--muted)] text-lg">
            Pas des slogans. Des standards qu'on s'impose sur chaque projet, sans exception.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {COMMITMENTS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="card-base p-8 flex gap-6 items-start group hover:border-brand-primary/40 transition-colors"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={22} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TÉMOIGNAGES ───────────────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Ce que disent nos clients</h2>
          <p className="text-[var(--muted)]">Des projets livrés, des équipes satisfaites, des produits qui tournent.</p>
        </div>
        <div className="relative max-w-2xl mx-auto min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeT}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}
              className="card-base p-10 space-y-6 text-center"
            >
              <div className="flex justify-center gap-1">
                {Array.from({ length: TESTIMONIALS[activeT].rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-brand-primary fill-brand-primary" />
                ))}
              </div>
              <p className="text-lg leading-relaxed text-[var(--foreground)]">
                "{TESTIMONIALS[activeT].text}"
              </p>
              <div>
                <p className="font-bold">{TESTIMONIALS[activeT].name}</p>
                <p className="text-sm text-[var(--muted)]">{TESTIMONIALS[activeT].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i} onClick={() => setActiveT(i)}
                className={`h-2 rounded-full transition-all ${i === activeT ? 'bg-brand-primary w-6' : 'bg-brand-primary/30 w-2'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="container-max px-6">
        <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white">
              Votre projet mérite<br />le meilleur départ.
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Dites-nous ce que vous construisez. On vous dit comment on peut vous aider —
              sans engagement, sans jargon, sans délai.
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