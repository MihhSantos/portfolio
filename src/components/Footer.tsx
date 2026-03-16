import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Code } from 'lucide-react';
import Logo from "../../public/logo-jhow.webp"

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] relative overflow-hidden py-12 border-t border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[100px] bg-gradient-to-r from-[#E70149]/10 via-[#03E5FB]/10 to-[#E70149]/10 blur-[50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-2 bg-white/5 rounded-xl border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <img 
                src={Logo}
                alt="Jhow Technology Logo" 
                className="h-10 w-10 object-contain drop-shadow-md"
              />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">Jhow <span className="text-[#03E5FB]">Technology</span></span>
          </div>
          
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed text-lg">
            Desenvolvendo soluções inovadoras em tecnologia. Transformando ideias em realidade através do <span className="text-white font-medium">código</span>.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-gray-400 mb-8 font-medium">
            <span>Feito com</span>
            <Heart size={18} className="text-[#E70149] fill-current animate-pulse" />
            <span>e</span>
            <Code size={18} className="text-[#03E5FB]" />
            <span>por <span className="text-white hover:text-[#03E5FB] transition-colors cursor-pointer">Jonathas Pereira Gonçalves</span></span>
          </div>
          
          <div className="border-t border-white/10 pt-8">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Jhow Technology. Todos os direitos reservados.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;