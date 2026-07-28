import React, { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Mail, Phone } from 'lucide-react';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const navItems = [
  { id: 'home', label: 'Início' },
  { id: 'about', label: 'Sobre' },
  { id: 'experience', label: 'Experiência' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'projects', label: 'Projetos' },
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
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
      role="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ${
          scrolled ? 'glass-card border-[#0AFF0E]/20' : 'bg-transparent'
        }`}>
          <div className="flex items-center gap-3">
            <img 
              src="/Logo.svg"
              alt="Miriã Santos Logo" 
              className="h-9 w-9 object-contain drop-shadow-md"
            />
            <button
              aria-label="Ir para a seção Sobre"
              onClick={() => scrollToSection('about')}
              className="text-white font-bold hover:text-[#0AFF0E] transition-colors tracking-wide text-left flex flex-col sm:flex-row sm:items-center sm:gap-2"
            >
              <span>Miriã Santos</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center bg-[#023344]/80 rounded-full px-2 py-1 backdrop-blur-md border border-[#0AFF0E]/20">
            {navItems.map((item) => (
              <button 
                key={item.id}
                aria-label={`Ir para a seção ${item.label}`} 
                onClick={() => scrollToSection(item.id)} 
                className="px-4 py-2 text-sm text-gray-200 hover:text-[#0AFF0E] hover:bg-white/5 rounded-full transition-all font-medium"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Social Links & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center space-x-3">
              <a href="https://linkedin.com/in/miriasantosdev/" aria-label="Linkedin" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#0AFF0E] transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:miriaalvesdossantos687@hotmail.com" aria-label="Email" className="text-gray-300 hover:text-[#0AFF0E] transition-colors">
                <Mail size={18} />
              </a>
              <a href="tel:+5514991091983" aria-label="Telefone" className="text-gray-300 hover:text-[#23D48E] transition-colors">
                <Phone size={18} />
              </a>
            </div>

            <button
              id="menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full bg-[#023344] text-white hover:bg-[#034d66] border border-[#0AFF0E]/30 transition-colors"
              aria-label={isMenuOpen ? "Fechar Menu" : "Abrir Menu"}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden absolute top-20 left-4 right-4 glass-card rounded-2xl p-6 shadow-2xl overflow-hidden transition-all duration-200 transform origin-top border border-[#0AFF0E]/30 ${
            isMenuOpen 
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
              : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
          }`}
        >
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button 
                key={item.id}
                aria-label={`Ir para a seção ${item.label}`} 
                onClick={() => scrollToSection(item.id)} 
                className="w-full text-left px-4 py-3 text-gray-200 hover:text-[#0AFF0E] hover:bg-[#023344]/80 rounded-xl transition-all font-medium"
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="flex justify-center items-center space-x-6 mt-6 pt-6 border-t border-white/10">
            <a href="https://linkedin.com/in/miriasantosdev/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#0AFF0E] transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:miriaalvesdossantos687@hotmail.com" aria-label="Email" className="text-gray-300 hover:text-[#0AFF0E] transition-colors">
              <Mail size={24} />
            </a>
            <a href="tel:+5514991091983" aria-label="Telefone" className="text-gray-300 hover:text-[#23D48E] transition-colors">
              <Phone size={24} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;