import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from "../../public/logo-jhow.webp";

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const navItems = [
  { id: 'home', label: 'Início' },
  { id: 'about', label: 'Sobre' },
  { id: 'experience', label: 'Experiência' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'contact', label: 'Contato' },
];

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
      role="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ${
          scrolled ? 'glass-card' : 'bg-transparent'
        }`}>
          <div className="flex items-center gap-3">
            <img 
              src={Logo}
              alt="Jhow Technology Logo" 
              className="h-9 w-9 rounded-full shadow-lg"
            />
            <button
              aria-label="Ir para a seção Sobre"
              onClick={() => scrollToSection('about')}
              className="text-white font-medium hover:opacity-80 transition-opacity tracking-wide"
            >
              Jhow Technology
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center bg-white/5 rounded-full px-2 py-1 backdrop-blur-md border border-white/10">
            {navItems.map((item) => (
              <button 
                key={item.id}
                aria-label={`Ir para a seção ${item.label}`} 
                onClick={() => scrollToSection(item.id)} 
                className="px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Social Links & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center space-x-3">
              <a href="https://github.com/JHOW2004" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-white transition-colors">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/jonathas-pereira-gon%C3%A7alves-abb045211" aria-label="Linkedin" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
                <Linkedin size={18} />
              </a>
            </div>

            <button
              id="menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label={isMenuOpen ? "Fechar Menu" : "Abrir Menu"}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-20 left-4 right-4 glass-card rounded-2xl p-6 shadow-2xl overflow-hidden"
            >
              <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <button 
                    key={item.id}
                    aria-label={`Ir para a seção ${item.label}`} 
                    onClick={() => scrollToSection(item.id)} 
                    className="w-full text-left px-4 py-3 text-gray-200 hover:text-white hover:bg-white/10 rounded-xl transition-all font-medium"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              
              <div className="flex justify-center items-center space-x-6 mt-6 pt-6 border-t border-white/10">
                <a href="https://github.com/JHOW2004" target="_blank" aria-label="GitHub" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/jonathas-pereira-gon%C3%A7alves-abb045211" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:jonathaspereira673@gmail.com" aria-label="Email" className="text-gray-400 hover:text-[#EA4335] transition-colors">
                  <Mail size={24} />
                </a>
                <a href="tel:+5514988168763" aria-label="Telefone" className="text-gray-400 hover:text-[#34A853] transition-colors">
                  <Phone size={24} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;