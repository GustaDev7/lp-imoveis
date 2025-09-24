"use client";

import React, { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-[#580D94]">
          Imóvel360
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#solucao" className="text-gray-600 hover:text-[#580D94] transition duration-300">Solução</a>
          <a href="#servico" className="text-gray-600 hover:text-[#580D94] transition duration-300">Serviço</a>
          <a href="#tour" className="text-gray-600 hover:text-[#580D94] transition duration-300">Tour 360°</a>
          <a href="https://wa.me/556196256505?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20proposta%20para%20o%20servi%C3%A7o%20de%20site%20para%20im%C3%B3veis."
            target="_blank"
            className="bg-[#580D94] text-white px-6 py-2 rounded-full hover:bg-[#450A72] transition duration-300">
            Solicitar Proposta
          </a>
        </nav>

        <button id="mobile-menu-button" className="md:hidden text-gray-600 p-2" onClick={toggleMenu}>
          <AiOutlineMenu size={24} />
        </button>
      </div>

      {/* Backdrop com efeito de blur */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-70 visible backdrop-filter backdrop-blur-sm' : 'opacity-0 invisible'}`}
        onClick={toggleMenu}
      ></div>

      <div
        className={`fixed inset-y-0 right-0 w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <button id="close-menu" className="absolute top-4 right-4 text-gray-600 p-2" onClick={toggleMenu}>
          <AiOutlineClose size={24} />
        </button>
        <nav className="flex flex-col items-center justify-center h-full space-y-8">
          <a href="#solucao" className="text-2xl text-gray-800 hover:text-[#580D94] transition duration-300" onClick={toggleMenu}>Solução</a>
          <a href="#servico" className="text-2xl text-gray-800 hover:text-[#580D94] transition duration-300" onClick={toggleMenu}>Serviço</a>
          <a href="#tour" className="text-2xl text-gray-800 hover:text-[#580D94] transition duration-300" onClick={toggleMenu}>Tour 360°</a>
          <a href="#contato" className="bg-[#580D94] text-white px-8 py-3 rounded-full text-xl mt-4 hover:bg-[#450A72] transition duration-300" onClick={toggleMenu}>Solicitar Proposta</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;