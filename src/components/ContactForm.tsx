import React, { useState, useRef } from 'react';
import { Send, CheckCircle2, AlertCircle, User, Mail, Phone, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'sending' | 'success' | 'error';

const PROJECT_TYPES = [
  { value: 'web',     label: 'Développement Web' },
  { value: 'mobile',  label: 'Application Mobile' },
  { value: 'desktop', label: 'Logiciel Desktop' },
  { value: 'design',  label: 'UI/UX Design' },
  { value: 'audit',   label: 'Audit & Optimisation' },
  { value: 'other',   label: 'Autre' },
];

/* ── Reusable field wrapper ─────────────────────────────────────── */
interface FieldProps {
  label: string;
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}
const Field = ({ label, icon, error, children }: FieldProps) => (
  <div className="space-y-2">
    <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
      {icon}
      {label}
    </label>
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="text-xs text-red-400 flex items-center gap-1"
        >
          <AlertCircle size={12} /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

/* ── Main component ─────────────────────────────────────────────── */
const ContactForm = () => {
  const formRef  = useRef<HTMLFormElement>(null);
  const [status, setStatus]   = useState<Status>('idle');
  const [errors, setErrors]   = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  /* Live validation */
  const validate = (name: string, value: string) => {
    if (!value.trim()) return 'Ce champ est requis';
    if (name === 'user_email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return 'Adresse email invalide';
    if (name === 'user_phone' && !/^[+\d\s]{7,}$/.test(value))
      return 'Numéro de téléphone invalide';
    return '';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    setErrors(err => ({ ...err, [name]: validate(name, value) }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (touched[name]) setErrors(err => ({ ...err, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Validate all fields before submit
    const fields = ['user_name', 'user_email', 'user_phone', 'message'];
    const newErrors: Record<string, string> = {};
    fields.forEach(f => {
      const el = formRef.current?.elements.namedItem(f) as HTMLInputElement | null;
      if (el) newErrors[f] = validate(f, el.value);
    });
    setErrors(newErrors);
    setTouched(fields.reduce((a, f) => ({ ...a, [f]: true }), {}));
    if (Object.values(newErrors).some(Boolean)) return;

    setStatus('sending');
    try {
      await emailjs.sendForm('service_6zt92a7', 'template_2hqlp1f', formRef.current, 'zoDssjLwqjh3lPOhW');
      await emailjs.sendForm('service_6zt92a7', 'template_zpmfo6x', formRef.current, 'zoDssjLwqjh3lPOhW');
      setStatus('success');
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus('error');
    }
  };

  const inputBase = "w-full bg-[var(--accent)] border border-[var(--border)] rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all text-[var(--foreground)] placeholder:text-[var(--muted)]/50";
  const inputErr  = "border-red-400/60 focus:border-red-400 focus:ring-red-400/20";

  /* ── Success state ── */
  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-base p-12 text-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.1 }}
          className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle2 className="text-green-500" size={40} />
        </motion.div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Message envoyé !</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            Merci pour votre message. Un accusé de réception vient d'être envoyé à votre adresse.
            L'équipe SSD vous répondra sous 24h.
          </p>
        </div>
        <button
          onClick={() => { setStatus('idle'); setErrors({}); setTouched({}); }}
          className="text-brand-primary font-bold hover:underline text-sm"
        >
          Envoyer un autre message
        </button>
      </motion.div>
    );
  }

  /* ── Error state ── */
  if (status === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-base p-12 text-center space-y-6"
      >
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="text-red-400" size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Une erreur est survenue</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            Le message n'a pas pu être transmis. Réessayez ou contactez-nous directement au{' '}
            <a href="tel:+221772298684" className="text-brand-primary font-bold">+221 77 229 86 84</a>.
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="btn-primary px-8"
        >
          Réessayer
        </button>
      </motion.div>
    );
  }

  /* ── Form ── */
  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">

      {/* Row 1: Nom + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Nom complet" icon={<User size={12} />} error={touched.user_name ? errors.user_name : ''}>
          <input
            type="text" name="user_name" placeholder="Votre nom"
            onBlur={handleBlur} onChange={handleChange}
            className={cn(inputBase, touched.user_name && errors.user_name && inputErr)}
          />
        </Field>
        <Field label="Email" icon={<Mail size={12} />} error={touched.user_email ? errors.user_email : ''}>
          <input
            type="email" name="user_email" placeholder="votre@email.com"
            onBlur={handleBlur} onChange={handleChange}
            className={cn(inputBase, touched.user_email && errors.user_email && inputErr)}
          />
        </Field>
      </div>

      {/* Row 2: Téléphone + Type projet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Téléphone" icon={<Phone size={12} />} error={touched.user_phone ? errors.user_phone : ''}>
          <input
            type="tel" name="user_phone" placeholder="+221 77 000 00 00"
            onBlur={handleBlur} onChange={handleChange}
            className={cn(inputBase, touched.user_phone && errors.user_phone && inputErr)}
          />
        </Field>
        <Field label="Type de projet" icon={<Layers size={12} />}>
          <div className="relative">
            <select name="project_type" className={cn(inputBase, 'appearance-none cursor-pointer')}>
              {PROJECT_TYPES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--muted)]"
              xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </div>
        </Field>
      </div>

      {/* Message */}
      <Field label="Message" icon={<Send size={12} />} error={touched.message ? errors.message : ''}>
        <textarea
          name="message" rows={5}
          placeholder="Décrivez votre projet : contexte, objectifs, délais souhaités..."
          onBlur={handleBlur}
          onChange={handleChange as React.ChangeEventHandler<HTMLTextAreaElement>}
          className={cn(inputBase, 'resize-none', touched.message && errors.message && inputErr)}
        />
      </Field>

      {/* Budget hint — facultatif, pas de validation */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          Budget estimé <span className="normal-case font-normal">(facultatif)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {['< 500 000 FCFA', '500k – 1M FCFA', '1M – 5M FCFA', '+ 5M FCFA'].map(b => (
            <label key={b} className="cursor-pointer">
              <input type="radio" name="budget" value={b} className="sr-only peer" />
              <span className="block px-4 py-2 rounded-xl border border-[var(--border)] text-sm text-[var(--muted)] peer-checked:border-brand-primary peer-checked:text-brand-primary peer-checked:bg-brand-primary/5 hover:border-brand-primary/40 transition-all">
                {b}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full flex items-center justify-center gap-3 py-4 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            Envoyer le message
            <Send size={18} />
          </>
        )}
      </button>

      <p className="text-center text-xs text-[var(--muted)]">
        Réponse garantie sous 24h — Devis gratuit et sans engagement
      </p>
    </form>
  );
};

export default ContactForm;