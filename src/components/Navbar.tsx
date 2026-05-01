import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowRight, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavLink { name: string; path: string; }

const NAV_LINKS: NavLink[] = [
  { name: 'Accueil',      path: '/' },
  { name: 'À propos',     path: '/about' },
  { name: 'Services',     path: '/services' },
  { name: 'Réalisations & Équipe', path: '/portfolio' },
  //{ name: 'Équipe',       path: '/portfolio' },
  { name: 'Contact',      path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen]   = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isDark, setIsDark]   = useState<boolean>(true);
  const location = useLocation();

  /* Close mobile menu on route change */
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6',
        scrolled
          ? 'py-3 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)] shadow-sm'
          : 'py-6 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="SSD Consulting"
            className="h-10 w-10 rounded-full object-cover border border-[var(--border)] group-hover:border-brand-primary transition-colors"
          />
          <span className="font-bold text-lg text-brand-primary">
            SSD Consulting
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">

          {/* Links */}
          <div className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors',
                    active
                      ? 'text-brand-primary'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--accent)]'
                  )}
                >
                  {link.name}
                  {/* Active underline */}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="h-6 w-px bg-[var(--border)]" />

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-[var(--accent)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="Changer le thème"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Quick contact WhatsApp */}
            <a
              href="https://wa.me/22176 548 90 19"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-[var(--accent)] text-[var(--muted)] hover:text-brand-primary transition-colors"
              aria-label="Nous contacter sur WhatsApp"
            >
              <Phone size={18} />
            </a>

            {/* CTA */}
            <Link
              to="/contact"
              className="btn-primary py-2 text-sm flex items-center gap-1.5 group"
            >
              Démarrer
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-[var(--accent)] text-[var(--muted)] transition-colors"
            aria-label="Changer le thème"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="p-2 rounded-lg hover:bg-[var(--accent)] text-[var(--foreground)] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
                className="flex"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 right-0 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] md:hidden overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {NAV_LINKS.map((link, i) => {
                const active = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        'flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium transition-colors',
                        active
                          ? 'text-brand-primary bg-brand-primary/5'
                          : 'text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--accent)]'
                      )}
                    >
                      {link.name}
                      {active && <ArrowRight size={16} className="text-brand-primary" />}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Divider */}
              <div className="my-2 border-t border-[var(--border)]" />

              {/* Mobile CTA */}
              <Link
                to="/contact"
                className="btn-primary text-center flex items-center justify-center gap-2 group"
              >
                Demander un devis
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* WhatsApp mobile */}
              <a
                href="https://wa.me/22176 548 90 19"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[var(--border)] text-sm font-medium text-[var(--muted)] hover:border-brand-primary hover:text-brand-primary transition-colors"
              >
                <Phone size={15} />
                +221 76 548 90 19
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;