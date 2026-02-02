import React, { useState, useEffect } from 'react';
import { Snowflake, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'about') => void;
  currentView: 'home' | 'about';
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, view: 'home' | 'about', section?: string) => {
    e.preventDefault();
    onNavigate(view);
    setMobileMenuOpen(false);
    
    if (section && view === 'home') {
      setTimeout(() => {
        const el = document.getElementById(section);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || currentView === 'about' ? 'glass-panel py-3 shadow-lg shadow-arctic-400/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center space-x-2 group outline-none"
        >
          <Snowflake className={`w-8 h-8 transition-transform duration-500 group-hover:rotate-180 ${currentView === 'home' ? 'text-arctic-400' : 'text-white'}`} />
          <span className="text-xl font-bold tracking-wider text-white uppercase">
            Arctic Edge
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a 
            href="#services" 
            onClick={(e) => handleLinkClick(e, 'home', 'about')}
            className={`transition-colors text-sm font-semibold tracking-wide ${currentView === 'home' ? 'text-gray-300 hover:text-arctic-400' : 'text-gray-400 hover:text-white'}`}
          >
            SERVICES
          </a>
          <a 
            href="#about" 
            onClick={(e) => handleLinkClick(e, 'about')}
            className={`transition-colors text-sm font-semibold tracking-wide ${currentView === 'about' ? 'text-arctic-400' : 'text-gray-300 hover:text-arctic-400'}`}
          >
            OUR STORY
          </a>
          <a 
            href="#reviews" 
            onClick={(e) => handleLinkClick(e, 'home', 'reviews')}
            className="text-gray-300 hover:text-arctic-400 transition-colors text-sm font-semibold tracking-wide"
          >
            REVIEWS
          </a>
          <button className="px-5 py-2 border border-arctic-400 text-arctic-400 rounded-full hover:bg-arctic-400 hover:text-black transition-all duration-300 text-sm font-bold">
            CLIENT LOGIN
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel absolute w-full top-full left-0 p-6 flex flex-col space-y-4 border-t border-white/10">
          <a href="#services" className="text-gray-200 hover:text-arctic-400" onClick={(e) => handleLinkClick(e, 'home', 'about')}>Services</a>
          <a href="#about" className="text-gray-200 hover:text-arctic-400" onClick={(e) => handleLinkClick(e, 'about')}>Our Story</a>
          <a href="#reviews" className="text-gray-200 hover:text-arctic-400" onClick={(e) => handleLinkClick(e, 'home', 'reviews')}>Reviews</a>
        </div>
      )}
    </nav>
  );
};