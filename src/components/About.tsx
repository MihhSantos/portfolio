import React from 'react';
import { Code, Smartphone, Cloud, Database } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  const cards = [
    {
      icon: <Code className="text-[#03E5FB]" size={28} />,
      title: "Web Development",
      desc: "React, Next.js, Vue, Angular e mais",
      bgHover: "hover:shadow-[0_0_30px_rgba(3,229,251,0.15)]"
    },
    {
      icon: <Smartphone className="text-[#E70149]" size={28} />,
      title: "Mobile Development",
      desc: "React Native, Ionic, apps nativos",
      bgHover: "hover:shadow-[0_0_30px_rgba(231,1,73,0.15)]"
    },
    {
      icon: <Cloud className="text-[#03E5FB]" size={28} />,
      title: "Cloud Computing",
      desc: "AWS, Google Cloud, Azure",
      bgHover: "hover:shadow-[0_0_30px_rgba(3,229,251,0.15)]"
    },
    {
      icon: <Database className="text-[#E70149]" size={28} />,
      title: "Databases",
      desc: "PostgreSQL, MySQL, Oracle, MongoDB, Redis",
      bgHover: "hover:shadow-[0_0_30px_rgba(231,1,73,0.15)]"
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Sobre <span className="bg-gradient-to-r from-[#E70149] to-[#03E5FB] bg-clip-text text-transparent">Mim</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#E70149] to-[#03E5FB] mx-auto rounded-full opacity-80 decoration-glow"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <motion.p variants={itemVariants} className="text-xl text-gray-600 leading-relaxed font-light">
              Profissional na área de desenvolvimento de software há 6 anos, sendo todos voltados para o segmento de 
              desenvolvimento mobile nativo e híbrido, desenvolvimento web e computação em nuvem.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-xl text-gray-600 leading-relaxed font-light">
              Sou desenvolvedor Full Stack podendo desempenhar qualquer função no âmbito de desenvolvimento, 
              utilizando as principais e mais variadas linguagens usadas no mercado como: Java, Javascript/Typescript, 
              PHP e entre outras linguagens.
            </motion.p>

            <motion.div variants={itemVariants} className="bg-gray-50/80 backdrop-blur-md p-8 rounded-2xl relative overflow-hidden group shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-[#E70149]/5 to-[#03E5FB]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-gradient-to-r from-[#E70149] to-[#03E5FB] rounded-full"></span>
                Formação
              </h3>
              <div className="space-y-6 relative z-10">
                <div className="pl-4 border-l-2 border-gray-200 hover:border-[#03E5FB]/50 transition-colors duration-300">
                  <h4 className="text-lg font-semibold text-gray-900 tracking-wide">Tecnólogo em Banco de Dados</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">Fatec Bauru | 2022 – 2024</p>
                </div>
                <div className="pl-4 border-l-2 border-gray-200 hover:border-[#E70149]/50 transition-colors duration-300">
                  <h4 className="text-lg font-semibold text-gray-900 tracking-wide">Técnico em Desenvolvimento de Sistemas</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">ETEC Rodrigues de Abreu | 2020 - 2021</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className={`bg-white border border-gray-100 shadow-lg p-8 rounded-3xl transition-all duration-300 group cursor-pointer hover:shadow-xl hover:-translate-y-2`}
              >
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-inner">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-wide">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;