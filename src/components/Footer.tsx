import React from 'react';
import { motion } from 'framer-motion';
import { Heart, BarChart2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#000000] relative overflow-hidden py-12 border-t border-[#0AFF0E]/20">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[100px] bg-gradient-to-r from-[#0AFF0E]/10 via-[#23D48E]/10 to-[#0AFF0E]/10 blur-[50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-2 bg-[#023344] rounded-xl border border-[#0AFF0E]/30 shadow-[0_0_15px_rgba(10,255,14,0.1)]">
              <img 
                src="/Logo.svg"
                alt="Miriã Santos Logo" 
                className="h-10 w-10 object-contain drop-shadow-md"
              />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">Miriã <span className="text-[#0AFF0E]">Santos</span></span>
          </div>
          
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed text-base">
            Analista de Dados & BI Developer. Transformando dados brutos em <span className="text-[#0AFF0E] font-semibold">insights estratégicos</span> para tomadas de decisão.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-gray-300 mb-8 font-medium">
            <span>Desenvolvido com</span>
            <Heart size={18} className="text-[#0AFF0E] fill-current animate-pulse" />
            <span>e dados por</span>
            <span className="text-[#23D48E] font-bold">Miriã Santos</span>
          </div>
          
          <div className="border-t border-white/10 pt-8">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Miriã Santos. Todos os direitos reservados.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;