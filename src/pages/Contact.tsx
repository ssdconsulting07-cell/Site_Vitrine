import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail, Phone, MapPin, Clock, ArrowRight,
  MessageSquare, CheckCircle2, Zap, Send,
  ChevronDown, ChevronRight,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import ContactForm from '../components/ContactForm';

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const CONTACT_INFOS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ssdconsulting07@gmail.com',
    href: 'mailto:ssdconsulting07@gmail.com',
    sub: 'Réponse sous 24h',
  },
  {
    icon: Phone,
    label: 'Téléphones',
    values: [
      { display: '+221 77 527 89 80', href: 'tel:+221775278980' },
      { display: '+221 76 548 90 19', href: 'tel:+221765489019' },
      { display: '+221 77 527 89 80', href: 'tel:+221772298684' },
    ],
    
    sub: 'Lun–Ven, 9h–18h',
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'Dakar, Sénégal',
    sub: 'Disponibles à distance',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lun – Ven : 09h – 18h',
    sub: 'Support 24/7 pour urgences',
  },
];

const FAQS = [
  {
    q: 'Quel est le délai moyen pour un projet web ?',
    a: "Ça dépend de la complexité. Un site vitrine prend 2 à 4 semaines. Une application complète, 6 à 12 semaines. On établit un planning réaliste dès notre premier échange.",
  },
  {
    q: 'Vous travaillez avec des clients hors du Sénégal ?',
    a: "Absolument. On collabore à distance sans friction — appels vidéo, outils de suivi partagés, livrables réguliers. La géographie n'est pas un obstacle.",
  },
  {
    q: 'Comment se passe le devis ?',
    a: "Envoyez-nous votre besoin via le formulaire. On revient avec une proposition claire, un délai réaliste et un prix transparent — sous 48h, sans engagement.",
  },
  {
    q: "Que se passe-t-il après la livraison ?",
    a: "On reste. Formation, support post-lancement, maintenance évolutive — on accompagne votre produit sur le long terme, pas juste jusqu'au go-live.",
  },
];

const STEPS = [
  { icon: MessageSquare, step: '01', label: 'Décrivez votre projet', desc: 'Via le formulaire, WhatsApp ou par email. Aucun détail n\'est trop petit.' },
  { icon: Zap,           step: '02', label: 'On répond sous 24h',   desc: 'Avec une première approche, des questions ciblées et une estimation.' },
  { icon: CheckCircle2,  step: '03', label: 'On démarre ensemble',  desc: 'Kick-off, planning, premiers livrables. Le projet prend vie rapidement.' },
];

/* ══════════════════════════════════════════════════════
   FAQ ACCORDION
══════════════════════════════════════════════════════ */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      viewport={{ once: true }}
      className="card-base overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-brand-primary/5 transition-colors group"
      >
        <span className="font-semibold text-[var(--foreground)] group-hover:text-brand-primary transition-colors">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-brand-primary flex-shrink-0"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[var(--muted)] text-sm leading-relaxed border-t border-[var(--border)] pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════
   CONTACT PAGE
══════════════════════════════════════════════════════ */
const Contact = () => {
  return (
    <div className="pb-32 space-y-32">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-16 pb-8 px-6 overflow-hidden">
        {/* Ambient blobs */}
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
            Parlons de votre projet
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--foreground)]"
          >
            Une idée ?{' '}
            <span className="text-brand-primary">On s'en charge.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
              Expliquez-nous votre projet en quelques mots suffit. On revient avec une approche
            claire, un délai réaliste et un devis transparent. Sans engagement, sans jargon.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center items-center gap-6 pt-2 text-sm text-[var(--muted)]"
          >
            {['Réponse sous 24h', 'Devis gratuit & transparent', 'Aucun engagement'].map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-brand-primary" />{item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PROCESS EN 3 ÉTAPES ──────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Comment ça se passe ?</h2>
          <p className="text-[var(--muted)]">Simple, rapide, sans friction.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map(({ icon: Icon, step, label, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-base p-8 space-y-5 group hover:-translate-y-1 hover:border-brand-primary/40 transition-all relative"
            >
              {/* Connector arrow between steps (desktop) */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                  <ChevronRight size={20} className="text-brand-primary/40" />
                </div>
              )}
              <span className="text-xs font-black tracking-widest text-brand-primary/40">{step}</span>
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-lg">{label}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FORM + INFOS ─────────────────────────────────── */}
      <section className="container-max px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Left: contact infos + WhatsApp CTA */}
        <div className="lg:col-span-1 space-y-6">

          {/* Coordonnées */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-base p-8 space-y-8"
          >
            <h3 className="text-2xl font-bold">Coordonnées</h3>

            <div className="space-y-7">
              {CONTACT_INFOS.map(({ icon: Icon, label, value, values, href, sub }, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary flex-shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon size={20} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black tracking-widest text-[var(--muted)] uppercase">{label}</p>
                    {values ? (
                      <div className="space-y-1">
                        {values.map((v, j) => (
                          <a key={j} href={v.href} className="block font-semibold text-sm hover:text-brand-primary transition-colors">
                            {v.display}
                          </a>
                        ))}
                      </div>
                    ) : (
                      href
                        ? <a href={href} className="font-semibold text-sm hover:text-brand-primary transition-colors break-all">{value}</a>
                        : <p className="font-semibold text-sm">{value}</p>
                    )}
                    <p className="text-[11px] text-brand-primary/60 font-medium">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* WhatsApp CTA card */}
          <motion.a
            href="https://wa.me/221775278980"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="card-base p-7 flex items-center gap-5 group hover:border-brand-primary/50 hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 flex-shrink-0 group-hover:bg-green-500 group-hover:text-white transition-colors">
              <FaWhatsapp size={28} />
            </div>
            <div className="space-y-0.5">
              <p className="font-bold text-base">Écrire sur WhatsApp</p>
              <p className="text-[var(--muted)] text-xs leading-relaxed">Réponse rapide, directe, sans formalité.</p>
            </div>
            <ArrowRight size={18} className="text-brand-primary ml-auto group-hover:translate-x-1 transition-transform flex-shrink-0" />
          </motion.a>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            viewport={{ once: true }}
            className="card-base h-52 overflow-hidden relative group hover:border-brand-primary/40 transition-all"
          >
            <div className="absolute inset-0 bg-brand-primary/5 flex items-center justify-center text-center p-8">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-brand-primary group-hover:text-white transition-colors text-brand-primary">
                  <MapPin size={22} />
                </div>
                <p className="font-bold">Dakar, Sénégal</p>
                <p className="text-xs text-[var(--muted)] uppercase tracking-widest">Siège Social</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 card-base p-8 md:p-12 space-y-8"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase">
              <Send size={12} />
              Formulaire de contact
            </div>
            <h3 className="text-3xl font-bold">Envoyez-nous un message</h3>
            <p className="text-[var(--muted)] text-sm">
              Remplissez ce formulaire et on vous revient sous 24h avec une proposition adaptée.
            </p>
          </div>
          <ContactForm />
        </motion.div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="container-max px-6 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Questions fréquentes</h2>
          <p className="text-[var(--muted)] text-lg">
            Tout ce que vous avez envie de savoir avant de nous écrire.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, i) => (
            <FaqItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────── */}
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
              <a
                href="https://wa.me/221775278980"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-brand-primary hover:bg-white/90 px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl inline-flex items-center gap-2 group"
              >
                <FaWhatsapp size={20} />
                Écrire sur WhatsApp
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:ssdconsulting07@gmail.com"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all inline-flex items-center gap-2"
              >
                <Mail size={18} />
                Envoyer un email
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;