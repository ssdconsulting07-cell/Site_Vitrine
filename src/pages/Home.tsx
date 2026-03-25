import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code, Rocket, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS } from '../constants';
import { ServiceCard, ProjectCard } from '../components/Cards';

const Home = () => {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-secondary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container-max relative z-10">
          <div className="max-w-3xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
            >
              Expertise Digitale au Sénégal
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-[var(--foreground)]"
            >
              L'avenir digital, <br />
              <span className="text-brand-primary">programmé pour vous</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--muted)] text-lg md:text-xl max-w-2xl leading-relaxed"
            >
              De l'idée au code, nous bâtissons vos solutions. SSD Consulting transforme vos visions en réalités numériques concrètes, performantes et évolutives.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="/contact" className="btn-primary flex items-center gap-2 group">
                Demander un devis <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Nos services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container-max px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Projets Réalisés', value: '10+' },
            { label: 'Hackathons Participés', value: '3' },
            { label: 'Experts Tech', value: '4' },
            { label: 'Support', value: '24/7' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-2"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-brand-primary">{stat.value}</h3>
              <p className="text-sm font-medium text-[var(--muted)] uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Summary */}
      <section className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold">Qui sommes-nous ?</h2>
            <p className="text-[var(--muted)] text-lg leading-relaxed">
              SSD Consulting (Sen Solutions Digital Consulting) est un cabinet d'expertise technologique né de la complicité d'amis d'université. Notre équipe pluridisciplinaire accompagne les entreprises dans leur transformation numérique avec la fraîcheur d'une nouvelle structure et la rigueur d'experts chevronnés.
            </p>
            <div className="space-y-4">
              {['Innovation continue', 'Qualité de code irréprochable', 'Respect strict des délais', 'Accompagnement personnalisé'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-primary" size={20} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-brand-primary font-bold hover:underline">
              En savoir plus sur notre mission <ArrowRight size={18} />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="card-base p-12 md:p-16 bg-brand-primary/5 border-brand-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-primary/20 transition-colors" />
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                  <Rocket size={32} />
                </div>
                <h3 className="text-3xl font-bold">Une vision commune</h3>
                <p className="text-[var(--muted)] leading-relaxed">
                  "Nous avons forgé notre savoir-faire ensemble, des bancs de l'université aux hackathons internationaux. SSD Consulting est l'aboutissement de ce parcours."
                </p>
                <p className="font-bold text-brand-primary">— L'équipe Fondatrice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="container-max px-6 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Nos Services</h2>
            <p className="text-[var(--muted)] max-w-xl">
              Une expertise complète pour couvrir tous vos besoins technologiques, du design à la maintenance.
            </p>
          </div>
          <Link to="/services" className="btn-secondary">
            Voir tout
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-max px-6">
        <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white">Prêt à lancer votre projet ?</h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Discutons de vos idées et voyons comment nous pouvons les transformer en succès digital.
            </p>
            <div className="pt-4">
              <Link
                to="/contact"
                className="bg-white text-brand-primary hover:bg-white/90 px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl inline-block"
              >
                Contactez-nous dès aujourd'hui
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
