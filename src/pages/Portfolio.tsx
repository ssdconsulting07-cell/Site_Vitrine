import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectCard } from '../components/Cards';

const Portfolio = () => {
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
            Nos Réalisations
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[var(--foreground)]"
          >
            Projets <span className="text-brand-primary">Récents</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed"
          >
            Découvrez comment nous avons aidé nos clients à concrétiser leurs projets les plus ambitieux avec des solutions digitales sur mesure et performantes.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container-max px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </section>

      {/* CTA Section */}
      <section className="container-max px-6">
        <div className="card-base p-12 md:p-20 text-center space-y-8 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Votre projet pourrait être le prochain</h2>
          <p className="text-[var(--muted)] text-lg">
            Nous sommes toujours à la recherche de nouveaux défis stimulants. Contactez-nous pour discuter de votre idée et voir comment nous pouvons la réaliser.
          </p>
          <div className="pt-4">
            <Link to="/contact" className="btn-primary inline-block">
              Démarrer une collaboration
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
