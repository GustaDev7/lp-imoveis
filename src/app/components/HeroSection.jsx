import React from 'react';
import { FaRedo } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="hero-gradient pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between md:space-x-12">
          
          <div className="md:w-1/2 mb-12 md:mb-0" data-aos="fade-right">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Cansado de perder vendas por uma apresentação desorganizada do seu imóvel?
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Transforme o interesse de seus clientes em propostas reais com um site exclusivo, profissional e
              com um tour virtual 360° que vende por você.
            </p>
            <a
              href="https://wa.me/556194624993?text=Ol%C3%A1!%20Tenho%20interesse%20em%20apresentar%20meu%20im%C3%B3vel%20com%20eleg%C3%A2ncia%20e%20gostaria%20de%20saber%20mais."
              target="_blank"
              className="inline-block px-6 py-3 md:px-8 md:py-4 bg-[#580D94] text-white font-medium rounded-md hover:bg-[#450A72] transition duration-300 shadow-lg text-center"
            >
              Quero apresentar meu imóvel com elegância
            </a>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0" data-aos="fade-left">
            <div className="relative max-w-lg mx-auto">
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop"
                alt="Imóvel de luxo"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-lg shadow-lg flex items-center space-x-3 md:p-4 md:-bottom-6 md:-right-6 md:space-x-4">
                <div className="w-10 h-10 bg-[#EBE3F4] rounded-full flex items-center justify-center md:w-12 md:h-12">
                  {/* Ícone do React Icons */}
                  <FaRedo className="text-[#580D94] w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="font-medium text-sm md:text-base">Tour Virtual 360°</p>
                  <p className="text-xs md:text-sm text-gray-500">Experimente agora</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;