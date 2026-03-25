import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { ServiceCard } from '../components/Cards';

const Services = () => {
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
            Notre Expertise
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[var(--foreground)]"
          >
            Nos <span className="text-brand-primary">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed"
          >
            Nous offrons une gamme complète de services technologiques pour propulser votre entreprise dans l'ère digitale avec des solutions sur mesure, robustes et innovantes.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container-max px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </section>

      {/* Detailed Tech Section */}
      <section className="container-max px-6">
        <div className="card-base p-12 md:p-20 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Technologies & Outils</h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Nous sélectionnons les technologies les plus adaptées et performantes pour garantir la pérennité de vos projets.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 text-center">
            {[
              'React', 'Next.js', 'Laravel', 'Node.js', 
              'Flutter', 'React Native', 'MySQL', 'MongoDB', 
              'AWS', 'Docker', 'Figma', 'TypeScript'
            ].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="space-y-4 group"
              >
                <div className="w-16 h-16 bg-brand-primary/5 rounded-2xl mx-auto flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors">
                  <div className="w-2 h-2 bg-brand-primary rounded-full" />
                </div>
                <p className="text-sm font-bold text-[var(--muted)] uppercase tracking-widest group-hover:text-brand-primary transition-colors">
                  {tech}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
