import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import {
  FaLinkedinIn,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaGithub,
  FaTiktok,
  FaEnvelope
} from 'react-icons/fa6';

const SOCIALS: { Icon: React.ElementType; href: string; label: string }[] = [
  { Icon: FaLinkedinIn, href: '#',                              label: 'LinkedIn' },
  { Icon: FaXTwitter,   href: '#',                              label: 'X / Twitter' },
  { Icon: FaGithub,     href: '#',                              label: 'GitHub' },
  { Icon: FaWhatsapp,   href: 'https://wa.me/221772298684',     label: 'WhatsApp' },
  { Icon: FaTiktok,     href: '#',                              label: 'TikTok' },
  { Icon: FaEnvelope,   href: 'mailto:ssdconsulting07@gmail.com', label: 'Email' },
  { Icon: FaInstagram,  href: '#',                              label: 'Instagram' },
  { Icon: FaFacebookF,  href: '#',                              label: 'Facebook' },
];

const NAV_LINKS = [
  { label: 'Accueil',      to: '/' },
  { label: 'À propos',     to: '/about' },
  { label: 'Services',     to: '/services' },
  { label: 'Réalisations', to: '/portfolio' },
  { label: 'Équipe',       to: '/team' },
  { label: 'Contact',      to: '/contact' },
];

const EXPERTISE = [
  'Développement Web',
  'Applications Mobiles',
  'Logiciels Desktop',
  'UI/UX Design',
  'Maintenance & Support',
];

const Footer = () => {
  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)]">

      {/* ── Mini CTA band ────────────────────────────────────────────── */}
      <div className="border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--foreground)] font-bold text-lg">
            Un projet en tête ?{' '}
            <span className="text-brand-primary">Parlons-en . </span>
          </p>
          <Link
            to="/contact"
            className="btn-primary flex items-center gap-2 group text-sm"
          >
            Démarrer la conversation
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* ── Main grid ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.jpg"
              alt="SSD Consulting"
              className="h-10 w-10 rounded-full object-cover border border-[var(--border)]"
            />
            <span className="font-bold text-lg text-brand-primary group-hover:opacity-80 transition-opacity">
              SSD Consulting
            </span>
          </Link>

          <p className="text-[var(--muted)] text-sm leading-relaxed max-w-xs">
            Sen Solutions Digital Consulting — votre partenaire digital long terme au Sénégal.
            De l'idée au produit, on s'en charge.
          </p>

          {/* Socials */}
          <div className="flex flex-wrap gap-2">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all shadow-sm"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest text-[var(--foreground)] mb-6">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-[var(--muted)] hover:text-brand-primary transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all">
                    <ArrowRight size={12} />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Expertise */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest text-[var(--foreground)] mb-6">
            Expertise
          </h4>
          <ul className="space-y-3 text-sm text-[var(--muted)]">
            {EXPERTISE.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-6">
          <h4 className="font-bold text-xs uppercase tracking-widest text-[var(--foreground)] mb-6">
            Contact
          </h4>
          <div className="space-y-4 text-sm text-[var(--muted)]">
            <div className="flex items-start gap-3">
              <MapPin className="text-brand-primary shrink-0 mt-0.5" size={16} />
              <span>Dakar, Sénégal</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-brand-primary shrink-0" size={16} />
              <a
                href="tel:+221772298684"
                className="hover:text-brand-primary transition-colors"
              >
                +221 77 229 86 84
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-brand-primary shrink-0" size={16} />
              <a
                href="mailto:ssdconsulting07@gmail.com"
                className="hover:text-brand-primary transition-colors break-all"
              >
                ssdconsulting07@gmail.com
              </a>
            </div>
          </div>

          {/* WhatsApp quick CTA */}
          <a
            href="https://wa.me/221772298684"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-brand-primary border border-brand-primary/30 rounded-xl px-4 py-2.5 hover:bg-brand-primary hover:text-white transition-all"
          >
            <FaWhatsapp size={14} />
            Écrire sur WhatsApp
          </a>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-10 border-t border-[var(--border)] flex flex-col items-center justify-center gap-3 text-xs text-[var(--muted)] text-center">
        <p>© {new Date().getFullYear()} SSD Consulting. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;