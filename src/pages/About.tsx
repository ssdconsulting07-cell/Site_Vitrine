import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Users, Rocket, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="pb-32 space-y-32">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px]" />
        </div>
        
        <div className="container-max relative z-10 text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-wider uppercase"
          >
            Notre Histoire & Mission
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[var(--foreground)]"
          >
            Qui est <span className="text-brand-primary">SSD Consulting</span> ?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--muted)] text-lg md:text-xl leading-relaxed"
          >
            Sen Solutions Digital Consulting est né d'une volonté simple : apporter l'excellence technologique au service des entreprises sénégalaises et internationales. Nous sommes une équipe de passionnés, de développeurs et de designers unis par le goût de l'innovation et de la performance.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-max px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-base p-12 space-y-6"
        >
          <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center">
            <Target className="text-brand-primary" size={32} />
          </div>
          <h3 className="text-3xl font-bold">Notre Mission</h3>
          <p className="text-[var(--muted)] text-lg leading-relaxed">
            Accompagner nos clients dans la création de solutions digitales innovantes, performantes et durables qui répondent précisément à leurs besoins métiers. Nous ne nous contentons pas de coder, nous créons de la valeur.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-base p-12 space-y-6"
        >
          <div className="w-16 h-16 bg-brand-secondary/10 rounded-2xl flex items-center justify-center">
            <Eye className="text-brand-secondary" size={32} />
          </div>
          <h3 className="text-3xl font-bold">Notre Vision</h3>
          <p className="text-[var(--muted)] text-lg leading-relaxed">
            Devenir le partenaire technologique de référence en Afrique de l'Ouest, reconnu pour la qualité exceptionnelle de son code, son éthique de travail et l'impact transformateur de ses solutions numériques.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="container-max px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Nos Valeurs Fondamentales</h2>
          <p className="text-[var(--muted)] max-w-2xl mx-auto">
            Ce qui nous guide au quotidien dans chaque ligne de code et chaque interaction client.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Rocket, title: 'Innovation', desc: 'Nous explorons sans cesse les nouvelles technologies pour vous offrir le meilleur.' },
            { icon: Heart, title: 'Passion', desc: 'Nous aimons ce que nous faisons, et cela se voit dans la qualité de nos livrables.' },
            { icon: Shield, title: 'Intégrité', desc: 'La transparence et le respect de nos engagements sont au cœur de notre ADN.' },
            { icon: Users, title: 'Collaboration', desc: 'Nous travaillons main dans la main avec vous pour garantir votre succès.' }
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-6 p-8 rounded-3xl hover:bg-brand-primary/5 transition-colors"
            >
              <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
                <value.icon className="text-brand-primary" size={36} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold">{value.title}</h4>
                <p className="text-[var(--muted)] text-sm leading-relaxed">{value.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* History Section */}
      <section className="container-max px-6">
        <div className="card-base p-12 md:p-20 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Notre Histoire</h2>
            <div className="space-y-6 text-[var(--muted)] text-lg leading-relaxed">
              <p>
                L'histoire de SSD Consulting commence sur les bancs de la même université. Amis et passionnés de technologie, nous avons traversé ensemble des années de projets intenses, participé à de nombreux hackathons et forgé notre expérience sur des défis techniques de grande envergure.
              </p>
              <p>
                Cette complicité et ce savoir-faire partagé nous ont naturellement conduits à créer SSD Consulting, une entreprise nouvellement née mais riche d'une expertise solide et d'une vision commune : transformer le paysage digital par l'excellence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
