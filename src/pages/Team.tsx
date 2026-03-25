import React from 'react';
import { motion } from 'motion/react';
import { TEAM } from '../constants';
import { TeamMemberCard } from '../components/Cards';

const Team = () => {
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
            Nos Talents
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[var(--foreground)]"
          >
            Notre <span className="text-brand-primary">Équipe</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed"
          >
            Une équipe pluridisciplinaire d'experts passionnés, unis par une vision commune : bâtir l'excellence digitale au Sénégal et au-delà.
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="container-max px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {TEAM.map((member, i) => (
          <TeamMemberCard key={member.id} member={member} index={i} />
        ))}
      </section>

      {/* Recruitment Section */}
      <section className="container-max px-6">
        <div className="card-base p-12 md:p-20 text-center space-y-8 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Rejoignez l'aventure</h2>
          <p className="text-[var(--muted)] text-lg">
            Vous êtes passionné par le développement, le design ou l'innovation technologique ? Nous sommes toujours à la recherche de nouveaux talents pour renforcer notre équipe.
          </p>
          <div className="pt-4">
            <a 
              href="mailto:ssdconsulting07@gmail.com" 
              className="btn-primary inline-block"
            >
              Envoyez-nous votre CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
