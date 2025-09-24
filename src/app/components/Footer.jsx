import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-xl font-semibold mb-4">Imóvel360</h3>
            <p className="text-gray-400">
              A solução profissional para apresentação de imóveis com tour virtual 360°.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links</h4>
            <ul className="space-y-2">
              <li><a href="#solucao" className="text-gray-400 hover:text-white transition duration-300">Solução</a></li>
              <li><a href="#servico" className="text-gray-400 hover:text-white transition duration-300">Serviço</a></li>
              <li><a href="#tour" className="text-gray-400 hover:text-white transition duration-300">Tour 360°</a></li>
              <li><a href="#contato" className="text-gray-400 hover:text-white transition duration-300">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2">
             
              <li className="flex items-center text-gray-400">
                <FiPhone className="mr-2 w-5 h-5" /> (61) 99462-4993
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 md:mt-12 pt-6 md:pt-8 text-center text-gray-400">
          <p>&copy; 2025 Imóvel360. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;