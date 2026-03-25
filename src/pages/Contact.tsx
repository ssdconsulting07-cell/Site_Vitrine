import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="pb-32 space-y-32">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
        </div>
        
        <div className="container-max relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
          >
            Contactez-nous
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[var(--foreground)]"
          >
            Parlons de votre <span className="text-brand-primary">Projet</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed"
          >
            Vous avez une idée ? Un besoin technique urgent ? Notre équipe d'experts est à votre écoute pour vous accompagner dans chaque étape de votre transformation digitale.
          </motion.p>
        </div>
      </section>

      <section className="container-max px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-base p-8 space-y-10"
          >
            <h3 className="text-2xl font-bold">Coordonnées</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-brand-primary" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:ssdconsulting07@gmail.com" className="text-lg font-medium hover:text-brand-primary transition-colors">
                    ssdconsulting07@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-brand-primary" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest mb-1">Téléphones</p>
                  <div className="space-y-2">
                    <a href="tel:+221772298684" className="block text-lg font-medium hover:text-brand-primary transition-colors">+221 77 229 86 84</a>
                    <a href="tel:+221775278980" className="block text-lg font-medium hover:text-brand-primary transition-colors">+221 77 527 89 80</a>
                    <a href="tel:+221765489019" className="block text-lg font-medium hover:text-brand-primary transition-colors">+221 76 548 90 19</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-primary" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest mb-1">Localisation</p>
                  <p className="text-lg font-medium">Dakar, Sénégal</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-brand-primary" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest mb-1">Horaires</p>
                  <p className="text-lg font-medium">Lun - Ven: 09h - 18h</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="card-base h-64 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-brand-primary/5 flex items-center justify-center text-center p-8">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <MapPin className="text-brand-primary" size={24} />
                </div>
                <p className="font-bold text-lg">Dakar, Sénégal</p>
                <p className="text-xs text-[var(--muted)] uppercase tracking-widest">Siège Social</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 card-base p-8 md:p-12"
        >
          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold">Envoyez-nous un message</h3>
              <p className="text-[var(--muted)]">Nous vous répondrons dans les plus brefs délais.</p>
            </div>
            <ContactForm />
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;
