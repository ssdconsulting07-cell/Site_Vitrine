import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/">
            <Logo />
          </Link>
          <p className="text-[var(--muted)] text-sm leading-relaxed max-w-xs">
            Sen Solutions Digital Consulting. L'avenir digital, programmé pour vous. 
            Expertise et innovation au service de votre croissance.
          </p>
          <div className="flex gap-4">
            {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center text-[var(--muted)] hover:bg-brand-primary hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--foreground)] mb-6">Navigation</h4>
          <ul className="space-y-4 text-[var(--muted)] text-sm">
            <li><Link to="/" className="hover:text-brand-primary transition-colors">Accueil</Link></li>
            <li><Link to="/about" className="hover:text-brand-primary transition-colors">À propos</Link></li>
            <li><Link to="/services" className="hover:text-brand-primary transition-colors">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-brand-primary transition-colors">Réalisations</Link></li>
            <li><Link to="/team" className="hover:text-brand-primary transition-colors">Équipe</Link></li>
            <li><Link to="/contact" className="hover:text-brand-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--foreground)] mb-6">Expertise</h4>
          <ul className="space-y-4 text-[var(--muted)] text-sm">
            <li>Développement Web</li>
            <li>Applications Mobiles</li>
            <li>Logiciels Desktop</li>
            <li>UI/UX Design</li>
            <li>Maintenance & Support</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--foreground)] mb-6">Contact</h4>
          <div className="space-y-4 text-sm text-[var(--muted)]">
            <div className="flex items-start gap-3">
              <MapPin className="text-brand-primary shrink-0" size={18} />
              <span>Dakar, Sénégal</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-brand-primary shrink-0" size={18} />
              <a href="tel:+221772298684" className="hover:text-[var(--foreground)] transition-colors">+221 77 229 86 84</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-brand-primary shrink-0" size={18} />
              <a href="mailto:ssdconsulting07@gmail.com" className="hover:text-[var(--foreground)] transition-colors">ssdconsulting07@gmail.com</a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[var(--border)] text-center text-[var(--muted)] text-xs">
        <p>© {new Date().getFullYear()} SSD Consulting. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
