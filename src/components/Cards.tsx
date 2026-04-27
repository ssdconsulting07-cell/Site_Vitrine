import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LucideIcon, Globe, Smartphone, Monitor,
  Palette, Settings, ArrowRight, User,
  ExternalLink, Github, CheckCircle2
} from 'lucide-react';
import { Service, Project, TeamMember } from '../types';
import { cn } from '../lib/utils';

/* ── Icon registry ──────────────────────────────────────────────── */
const icons: Record<string, LucideIcon> = {
  Globe, Smartphone, Monitor, Palette, Settings,
};

/* ══════════════════════════════════════════════════════════════════
   SERVICE CARD
══════════════════════════════════════════════════════════════════ */
export const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const Icon = icons[service.icon] || Globe;
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-base hover:shadow-xl hover:-translate-y-1 group flex flex-col transition-all duration-300"
    >
      {/* Icon */}
      <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 text-brand-primary flex-shrink-0">
        <Icon size={24} />
      </div>

      {/* Title + desc */}
      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
      <p className="text-[var(--muted)] text-sm leading-relaxed mb-5 flex-grow">
        {service.description}
      </p>

      {/* Details — collapsible */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-2 mb-5 overflow-hidden"
          >
            {service.details.map((detail, i) => (
              <li key={i} className="text-xs text-[var(--muted)] flex items-start gap-2">
                <CheckCircle2 size={13} className="text-brand-primary flex-shrink-0 mt-0.5" />
                {detail}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2 mb-5">
        {service.technologies.map((tech) => (
          <span
            key={tech}
            className="text-[10px] uppercase tracking-wider font-bold text-brand-primary bg-brand-primary/5 px-2.5 py-1 rounded-md"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Toggle details */}
      <button
        onClick={() => setExpanded(v => !v)}
        className="flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:underline mt-auto w-fit"
      >
        {expanded ? 'Voir moins' : 'Voir les détails'}
        <motion.span animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
          <ArrowRight size={13} />
        </motion.span>
      </button>
    </motion.div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   PROJECT CARD
══════════════════════════════════════════════════════════════════ */
export const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-lg cursor-pointer"
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

      {/* Content */}
      <div className="absolute inset-0 p-7 flex flex-col justify-end">
        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] uppercase font-bold text-white bg-brand-primary/80 px-2 py-1 rounded backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>

        {/* Description — revealed on hover */}
        <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {project.description}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75">
          <button className="flex items-center gap-1.5 text-brand-primary font-bold text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md transition-colors">
            <ExternalLink size={14} />
            Voir le projet
          </button>
          {(project as any).github && (
            <a
              href={(project as any).github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/80 hover:text-white font-bold text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md transition-colors"
            >
              <Github size={14} />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TEAM MEMBER CARD
══════════════════════════════════════════════════════════════════ */
export const TeamMemberCard: React.FC<{ member: TeamMember; index: number }> = ({ member, index }) => {
  const hasPhoto = Boolean((member as any).photo);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-base p-0 overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Photo / avatar */}
      <div className="aspect-[4/5] overflow-hidden relative bg-brand-primary/5 flex items-center justify-center">
        {hasPhoto ? (
          <img
            src={(member as any).photo}
            alt={member.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <User size={80} className="text-brand-primary/30 group-hover:scale-110 transition-transform duration-500" />
        )}

        {/* Hover overlay avec skills */}
        <div className="absolute inset-0 bg-brand-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-6">
          <p className="text-white text-sm text-center leading-relaxed font-medium">
            {member.bio}
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {member.skills?.map((skill) => (
              <span
                key={skill}
                className="text-[10px] bg-white/20 text-white px-2.5 py-1 rounded-md font-bold uppercase tracking-wider"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 space-y-1">
        <h3 className="text-xl font-bold">{member.name}</h3>
        <p className="text-brand-primary text-sm font-semibold">{member.role}</p>
      </div>
    </motion.div>
  );
};