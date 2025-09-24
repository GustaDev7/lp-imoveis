import React from 'react';
import { FiMaximize } from 'react-icons/fi';

const TourSection = () => {
  return (
    <section id="tour" className="py-12 md:py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:space-x-12">
          <div className="md:w-1/2 mb-12 md:mb-0" data-aos="fade-right">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
              Deixe o comprador passear pelo imóvel antes mesmo de visitá-lo.
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              O tour virtual 360° não é apenas um recurso tecnológico, é uma máquina de qualificar clientes.
              Ele filtra os curiosos e traz até você apenas os compradores genuinamente interessados, que já
              se apaixonaram pelo espaço.
            </p>
            <p className="text-lg md:text-xl font-medium">
              Aumente a percepção de valor e passe uma imagem de inovação e exclusividade.
            </p>
          </div>
          <div className="md:w-1/2" data-aos="fade-left">
            <div className="relative">
              <img
                src="http://static.photos/technology/640x360/3"
                alt="Tour Virtual 360°"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white border-opacity-30">
                  <FiMaximize className="w-8 h-8 md:w-10 md:h-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourSection;