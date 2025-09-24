import React from 'react';
import { FiLayout, FiImage, FiRefreshCcw, FiSmartphone } from 'react-icons/fi';

const ServiceSection = () => {
  return (
    <section id="servico" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nós criamos o palco digital perfeito para o seu imóvel brilhar.
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-gray-600">
              Nosso serviço consiste em desenvolver um site exclusivo e sofisticado para cada imóvel que você
              deseja vender. Cuidamos de tudo para que você transmita o máximo de profissionalismo e
              elegância.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="feature-card bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl" data-aos="fade-up" data-aos-delay="100">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#EBE3F4] rounded-full flex items-center justify-center mb-6">
              <FiLayout className="text-[#580D94] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Design Sofisticado</h3>
            <p className="text-gray-600">Um layout limpo e moderno que valoriza cada detalhe do imóvel.</p>
          </div>
          <div className="feature-card bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl" data-aos="fade-up" data-aos-delay="200">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#EBE3F4] rounded-full flex items-center justify-center mb-6">
              <FiImage className="text-[#580D94] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Galeria Profissional</h3>
            <p className="text-gray-600">Fotos e vídeos organizados de forma intuitiva e atraente.</p>
          </div>
          <div className="feature-card bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl" data-aos="fade-up" data-aos-delay="300">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#EBE3F4] rounded-full flex items-center justify-center mb-6">
              <FiRefreshCcw className="text-[#580D94] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Tour Virtual 360°</h3>
            <p className="text-gray-600">A ferramenta definitiva para encantar compradores e se destacar.</p>
          </div>
          <div className="feature-card bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl" data-aos="fade-up" data-aos-delay="400">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F4E3E3] rounded-full flex items-center justify-center mb-6">
              <FiSmartphone className="text-[#940D0D] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Contato Direto</h3>
            <p className="text-gray-600">Formulário e botão de WhatsApp para o cliente falar com você facilmente.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;