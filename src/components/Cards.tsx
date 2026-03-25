import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon, Globe, Smartphone, Monitor, Palette, Settings, ArrowRight, User } from 'lucide-react';
import { Service, Project, TeamMember } from '../types';
import { cn } from '../lib/utils';

const icons: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Monitor,
  Palette,
  Settings,
};

export const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const Icon = icons[service.icon] || Globe;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-base hover:shadow-xl hover:-translate-y-1 group"
    >
      <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 text-brand-primary">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
      <p className="text-[var(--muted)] text-sm leading-relaxed mb-6">
        {service.description}
      </p>
      <ul className="space-y-2 mb-8">
        {service.details.slice(0, 3).map((detail, i) => (
          <li key={i} className="text-xs text-[var(--muted)] flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-brand-primary rounded-full" />
            {detail}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {service.technologies.map((tech) => (
          <span key={tech} className="text-[10px] uppercase tracking-wider font-bold text-brand-primary bg-brand-primary/5 px-2.5 py-1 rounded-md">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-lg"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex gap-2 mb-3">
          {project.technologies.map((tech) => (
            <span key={tech} className="text-[10px] uppercase font-bold text-white bg-brand-primary/80 px-2 py-1 rounded backdrop-blur-sm">
              {tech}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
        <p className="text-slate-200 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.description}
        </p>
        <button className="flex items-center gap-2 text-brand-primary font-bold text-sm group/btn bg-white/10 w-fit px-4 py-2 rounded-lg backdrop-blur-md">
          Voir le projet <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export const TeamMemberCard: React.FC<{ member: TeamMember; index: number }> = ({ member, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-base p-0 overflow-hidden group hover:shadow-xl"
    >
      <div className="aspect-[4/5] overflow-hidden relative bg-brand-primary/5 flex items-center justify-center">
        <User size={80} className="text-brand-primary/30 group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
        <p className="text-brand-primary text-sm font-semibold mb-4">{member.role}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {member.skills.map((skill) => (
            <span key={skill} className="text-[10px] bg-[var(--accent)] px-2.5 py-1 rounded-md text-[var(--muted)] font-medium">
              {skill}
            </span>
          ))}
        </div>
        <p className="text-[var(--muted)] text-xs leading-relaxed line-clamp-2">
          {member.bio}
        </p>
      </div>
    </motion.div>
  );
};
