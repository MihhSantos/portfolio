import React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import Perfil from '../../public/perfil.webp';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20"
      role="main"
    >
      {/* Background glowing orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E70149]/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none will-change-transform" 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#03E5FB]/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none will-change-transform" 
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
      >
        <motion.div variants={itemVariants} className="mb-10 relative inline-block cursor-pointer">
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#E70149] to-[#03E5FB] rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
            <img
              src={Perfil}
              alt="Jonathas Pereira Gonçalves"
              width={256}
              height={256}
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto object-cover shadow-2xl border-2 border-white/10 group-hover:border-white/30 transition-colors duration-500"
            />
          </motion.div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
          <span className="bg-gradient-to-r from-[#E70149] to-[#03E5FB] bg-clip-text text-transparent">
            Jonathas Pereira
          </span>
          <br />
          <span>Gonçalves</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-400 mb-6 max-w-3xl mx-auto font-light">
          Desenvolvedor Full Stack apaixonado pelo mundo da programação
        </motion.p>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
          4 anos de experiência em desenvolvimento mobile nativo e híbrido,
          desenvolvimento web e computação em nuvem
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center items-center mb-16">
          <button
            aria-label="Trabalho"
            id="trabalho"
            onClick={scrollToAbout}
            className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Conheça meu trabalho</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#E70149] to-[#03E5FB] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>

        <motion.button
          variants={itemVariants}
          onClick={scrollToAbout}
          className="text-gray-500 hover:text-white transition-colors"
          id="scrollDown"
          aria-label="Scroll"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={36} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
