import React from 'react';
import { MdPlayArrow } from 'react-icons/md';

const SolutionSection = () => {
  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:space-x-12">
          <div className="md:w-1/2 mb-12 md:mb-0" data-aos="fade-right">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              E se você pudesse apresentar seu imóvel em um único lugar, de forma imersiva e luxuosa?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Imagine enviar apenas um link para seu cliente e ele ter acesso a uma experiência completa: uma
              galeria de fotos em alta resolução, vídeos cinematográficos, todas as informações técnicas
              organizadas e, o principal, um tour virtual 360° onde ele pode "caminhar" pelo imóvel como se
              estivesse lá.
            </p>
            <p className="text-lg md:text-xl font-medium text-gray-900">
              Essa é a forma de vender imóveis no mercado atual.
            </p>
          </div>
          <div className="md:w-1/2" data-aos="fade-left">
            <div className="tour-container">
              <div className="tour-device bg-white p-4 rounded-xl shadow-2xl">
                <div className="relative overflow-hidden rounded-lg" style={{ paddingBottom: '56.25%' }}>
                  <img
                    src="http://static.photos/estate/640x360/2"
                    alt="Site de imóvel"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                      {/* Ícone do React Icons */}
                      <MdPlayArrow className="text-[#580D94] w-8 h-8" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-sm md:text-base">Residencial Samambaia</h4>
                    <p className="text-xs md:text-sm text-gray-500">Brasília - DF</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <i data-feather="share-2" className="text-gray-600 w-4 h-4 md:w-5 md:h-5"></i>
                    </button>
                    <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#580D94] flex items-center justify-center">
                      <i data-feather="phone" className="text-white w-4 h-4 md:w-5 md:h-5"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;