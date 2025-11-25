'use client';
import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            {/* Logo can go here */}
            <a href="/" className="text-2xl font-bold text-white">Logo</a>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            <a href="#home" className="text-lg text-green-400">Home</a>
            <a href="#about" className="text-lg text-gray-400 hover:text-white">About</a>
            <a href="#services" className="text-lg text-gray-400 hover:text-white">Service</a>
            <a href="#contact" className="text-lg text-gray-400 hover:text-white">Contact</a>
            <a href="#pricing" className="text-lg text-gray-400 hover:text-white">Plan</a>
          </nav>
          <div className="hidden md:block">
            <a href="#contact" className="text-lg text-white bg-transparent border border-white rounded-full px-6 py-2 hover:bg-white hover:text-black transition-colors">
              Contact Us
            </a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden bg-[#151515] py-4">
            <nav className="flex flex-col items-center space-y-4">
              <a href="#home" className="text-lg text-green-400">Home</a>
              <a href="#about" className="text-lg text-gray-400 hover:text-white">About</a>
              <a href="#services" className="text-lg text-gray-400 hover:text-white">Service</a>
              <a href="#contact" className="text-lg text-gray-400 hover:text-white">Contact</a>
              <a href="#pricing" className="text-lg text-gray-400 hover:text-white">Plan</a>
              <a href="#contact" className="text-lg text-white bg-transparent border border-white rounded-full px-6 py-2 hover:bg-white hover:text-black transition-colors">
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
