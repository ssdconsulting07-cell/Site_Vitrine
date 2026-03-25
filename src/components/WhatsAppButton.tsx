import React from 'react';
import { MessageSquare } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = '221772298684';
  const message = encodeURIComponent("Bonjour SSD Consulting, j'ai un projet à vous soumettre.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform neon-glow"
      title="Contactez-nous sur WhatsApp"
    >
      <MessageSquare className="text-white fill-white" size={28} />
    </a>
  );
};

export default WhatsAppButton;
