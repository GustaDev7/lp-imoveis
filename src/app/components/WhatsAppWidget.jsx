import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppWidget = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="https://wa.me/556194624993?text=Ol%C3%A1!%20Vi%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20apresenta%C3%A7%C3%B5es%20de%20im%C3%B3veis."
        target="_blank"
        aria-label="Fale conosco para criar o site do seu imóvel"
        className="whatsapp-button relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110"
      >
        <FaWhatsapp size={32} />
        {/* Tooltip (visível apenas em telas maiores) */}
        <div className="absolute right-16 md:right-20 top-1/2 transform -translate-y-1/2 hidden md:block px-4 py-2 bg-white text-gray-800 rounded-full shadow-md text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Solicite sua proposta
        </div>
      </a>
    </div>
  );
};

export default WhatsAppWidget;