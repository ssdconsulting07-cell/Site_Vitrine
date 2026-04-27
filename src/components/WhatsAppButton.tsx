import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { motion, AnimatePresence } from 'motion/react';

const PHONE   = '221772298684';
const MESSAGE = encodeURIComponent("Bonjour SSD Consulting, j'ai un projet à vous soumettre.");
const URL     = `https://wa.me/${PHONE}?text=${MESSAGE}`;

const WhatsAppButton = () => {
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">

      {/* Popup card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-2xl p-5 w-64 space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center">
                  <FaWhatsapp size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--foreground)]">SSD Consulting</p>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                    <span className="text-[10px] text-[var(--muted)]">En ligne</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="p-1 rounded-lg hover:bg-[var(--accent)] text-[var(--muted)] transition-colors"
                aria-label="Fermer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Message preview */}
            <div className="bg-[var(--accent)] rounded-xl rounded-tl-sm px-3 py-2.5">
              <p className="text-xs text-[var(--foreground)] leading-relaxed">
                Bonjour, j'ai un projet à vous soumettre.
              </p>
            </div>

            {/* CTA */}
            <a
              href={URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold rounded-xl transition-colors group"
            >
              Démarrer la conversation
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setExpanded(v => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contactez-nous sur WhatsApp"
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl relative"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={expanded ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0,   scale: 1 }}
            exit={{ opacity: 0, rotate: 90,    scale: 0.7 }}
            transition={{ duration: 0.15 }}
            className="flex items-center justify-center"
          >
            {expanded
              ? <X size={22} className="text-white" />
              : <FaWhatsapp size={26} className="text-white" />
            }
          </motion.span>
        </AnimatePresence>

        {/* Ping ring — visible uniquement quand fermé */}
        {!expanded && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        )}
      </motion.button>
    </div>
  );
};

export default WhatsAppButton;