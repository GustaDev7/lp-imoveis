import React from 'react';

const CtaSection = () => {
  return (
    <section id="contato" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-900" data-aos="fade-up">
          Pronto para elevar o nível da sua apresentação e vender mais rápido?
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-600" data-aos="fade-up" data-aos-delay="100">
          Fale conosco hoje mesmo e descubra como podemos criar um site impressionante para o seu imóvel.
        </p>
        <a
          href="https://wa.me/556194624993?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20proposta%20para%20o%20servi%C3%A7o%20de%20site%20para%20im%C3%B3veis%20com%20tour%20virtual."
          target="_blank"
          className="inline-block px-6 py-3 md:px-8 md:py-4 bg-[#580D94] text-white font-medium rounded-md hover:bg-[#450A72] transition duration-300 shadow-lg"
          data-aos="fade-up" data-aos-delay="200"
        >
          Solicitar uma proposta agora
        </a>
      </div>
    </section>
  );
};

export default CtaSection;