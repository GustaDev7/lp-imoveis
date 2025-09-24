import React from 'react';
import { FiMessageSquare, FiImage, FiUserX } from 'react-icons/fi';

const ProblemSection = () => {
  return (
    <section id="solucao" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Enviar fotos e vídeos por WhatsApp parece amador e confuso?
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-gray-600">
              Você se esforça para capturar as melhores imagens, grava vídeos detalhados, mas na hora de
              apresentar tudo a um comprador em potencial, o resultado é uma bagunça de arquivos soltos, links
              quebrados e informações perdidas.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F4E3E3] rounded-full flex items-center justify-center mb-6">
              <FiMessageSquare className="text-[#940D0D] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Mensagens Desorganizadas</h3>
            <p className="text-gray-600">Fotos e vídeos se perdem em meio a conversas, dificultando a avaliação do imóvel.</p>
          </div>
          <div className="bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F4F2E3] rounded-full flex items-center justify-center mb-6">
              <FiImage className="text-[#948E0D] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Baixa Qualidade</h3>
            <p className="text-gray-600">Compressão de arquivos reduz a qualidade das imagens, prejudicando a percepção de valor.</p>
          </div>
          <div className="bg-gray-50 p-6 md:p-8 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#EBE3F4] rounded-full flex items-center justify-center mb-6">
              <FiUserX className="text-[#580D94] w-7 h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Imagem Amadora</h3>
            <p className="text-gray-600">A desorganização transmite falta de profissionalismo, afastando clientes qualificados.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;