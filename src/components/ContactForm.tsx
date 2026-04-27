import React, { useState, useRef } from 'react'; // Ajout de useRef
import { Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import emailjs from '@emailjs/browser'; // Import du moteur

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null); // Référence pour le formulaire
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');

    try {
      // 1. Transmission INTERNE (Pour SSD Consulting)
      await emailjs.sendForm(
        'service_6zt92a7',
        'template_2hqlp1f', 
        formRef.current,
        'zoDssjLwqjh3lPOhW'
      );

      // 2. Transmission CLIENT (Accusé de réception)
      // Note : On utilise l'ID de ton template "Auto-Reply" (image 2)
      await emailjs.sendForm(
        'service_6zt92a7',
        'template_zpmfo6x', 
        formRef.current,
        'zoDssjLwqjh3lPOhW'
      );

      setStatus('success');
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      alert("Erreur lors de la transmission. Réessayez ou contactez-nous par téléphone.");
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-base p-12 text-center space-y-6"
      >
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="text-green-500" size={40} />
        </div>
        <h3 className="text-2xl font-bold">Message envoyé !</h3>
        <p className="text-[var(--muted)]">
          Merci de nous avoir contactés. L'équipe SSD vous répondra dans les plus brefs délais.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-brand-primary font-bold hover:underline"
        >
          Envoyer un autre message
        </button>
      </motion.div>
    );
  }

  const inputClasses = "w-full bg-[var(--accent)] border border-[var(--border)] rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all text-[var(--foreground)] placeholder:text-[var(--muted)]/50";
  const labelClasses = "text-xs font-bold uppercase tracking-wider text-[var(--muted)]";

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelClasses}>Nom complet</label>
          <input
            required
            type="text"
            name="user_name" // Variable EmailJS : {{user_name}}
            placeholder="Votre nom"
            className={inputClasses}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Email</label>
          <input
            required
            type="email"
            name="user_email" // Variable EmailJS : {{user_email}}
            placeholder="votre@email.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelClasses}>Téléphone</label>
          <input
            required
            type="tel"
            name="user_phone" // Variable EmailJS : {{user_phone}}
            placeholder="+221 ..."
            className={inputClasses}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Type de projet</label>
          <div className="relative">
            <select name="project_type" className={cn(inputClasses, "appearance-none")}>
              <option value="web">Développement Web</option>
              <option value="mobile">Application Mobile</option>
              <option value="design">UI/UX Design</option>
              <option value="other">Autre</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--muted)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className={labelClasses}>Message</label>
        <textarea
          required
          name="message" // Variable EmailJS : {{message}}
          rows={5}
          placeholder="Décrivez votre projet..."
          className={cn(inputClasses, "resize-none")}
        />
      </div>

      <button
        disabled={status === 'sending'}
        type="submit"
        className="btn-primary w-full flex items-center justify-center gap-3 py-4"
      >
        {status === 'sending' ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            Envoyer le message <Send size={18} />
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;