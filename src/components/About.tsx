import React from 'react';
import { BarChart3, Database, Cpu, FileCode2, GraduationCap, Award } from 'lucide-react';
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
      icon: <BarChart3 className="text-[#0AFF0E]" size={28} />,
      title: "Business Intelligence",
      desc: "Qlik Sense (Avançado), Power BI (DAX, Power Query), Storytelling com Dados",
      bgHover: "hover:shadow-[0_10px_30px_rgba(2,51,68,0.15)]"
    },
    {
      icon: <FileCode2 className="text-[#23D48E]" size={28} />,
      title: "Linguagens & Análise",
      desc: "SQL (CTEs, Joins, Queries Complexas), Python (Pandas, NumPy), R",
      bgHover: "hover:shadow-[0_10px_30px_rgba(2,51,68,0.15)]"
    },
    {
      icon: <Database className="text-[#0AFF0E]" size={28} />,
      title: "Banco de Dados",
      desc: "MySQL, PostgreSQL, Oracle, Modelagem Dimensional (Star Schema, Snowflake)",
      bgHover: "hover:shadow-[0_10px_30px_rgba(2,51,68,0.15)]"
    },
    {
      icon: <Cpu className="text-[#23D48E]" size={28} />,
      title: "Engenharia & Tecnologia",
      desc: "ETL, Automação de Pipelines, Integração de APIs, Git/GitHub, Node.js",
      bgHover: "hover:shadow-[0_10px_30px_rgba(2,51,68,0.15)]"
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Sobre <span className="bg-gradient-to-r from-[#023344] via-[#23D48E] to-[#0AFF0E] bg-clip-text text-transparent">Mim</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#023344] via-[#23D48E] to-[#0AFF0E] mx-auto rounded-full opacity-80 decoration-glow"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <motion.p variants={itemVariants} className="text-xl text-gray-700 leading-relaxed font-normal">
              Analista de Dados com formação em Banco de Dados e experiência nos setores de varejo e logística, 
              atuando no desenvolvimento de dashboards estratégicos, automação de pipelines e análise de indicadores de negócio.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-xl text-gray-700 leading-relaxed font-normal">
              Especialista em <strong className="text-[#023344] font-bold">SQL</strong>, <strong className="text-[#023344] font-bold">Python</strong> e ferramentas de BI (<strong className="text-[#023344] font-bold">Qlik Sense</strong> e <strong className="text-[#023344] font-bold">Power BI</strong>), 
              com foco em transformar dados em insights acionáveis para suporte à tomada de decisão e otimização de processos.
            </motion.p>

            <motion.div variants={itemVariants} className="bg-[#023344] p-8 rounded-3xl relative overflow-hidden group shadow-2xl border border-[#0AFF0E]/30 text-white">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0AFF0E]/10 to-[#23D48E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                <GraduationCap className="text-[#0AFF0E]" size={28} />
                Formação Acadêmica
              </h3>
              
              <div className="space-y-6 relative z-10 mb-8">
                <div className="pl-4 border-l-2 border-[#0AFF0E] hover:border-[#23D48E] transition-colors duration-300">
                  <h4 className="text-lg font-semibold text-white tracking-wide">Tecnólogo em Banco de Dados</h4>
                  <p className="text-[#23D48E] mt-1 font-medium text-sm">FATEC – Faculdade de Tecnologia de Bauru | Conclusão: 2024</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 pt-4 border-t border-white/10 relative z-10">
                <Award className="text-[#23D48E]" size={28} />
                Cursos Extracurriculares
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 relative z-10 text-sm">
                <div className="bg-black/30 p-3.5 rounded-xl border border-white/10 hover:border-[#0AFF0E]/40 transition-colors">
                  <span className="text-white font-medium block">Master Power BI</span>
                  <span className="text-gray-300 text-xs">Udemy</span>
                </div>
                <div className="bg-black/30 p-3.5 rounded-xl border border-white/10 hover:border-[#0AFF0E]/40 transition-colors">
                  <span className="text-white font-medium block">Especialista SQL</span>
                  <span className="text-gray-300 text-xs">MySQL, PostgreSQL, Oracle — Udemy</span>
                </div>
                <div className="bg-black/30 p-3.5 rounded-xl border border-white/10 hover:border-[#0AFF0E]/40 transition-colors">
                  <span className="text-white font-medium block">Python para Dados</span>
                  <span className="text-gray-300 text-xs">Lógica & Programação — Udemy</span>
                </div>
                <div className="bg-black/30 p-3.5 rounded-xl border border-white/10 hover:border-[#0AFF0E]/40 transition-colors">
                  <span className="text-white font-medium block">Full-Stack JavaScript</span>
                  <span className="text-gray-300 text-xs">Rocketseat</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className={`bg-white border border-[#023344]/15 shadow-xl p-8 rounded-3xl transition-all duration-300 group cursor-pointer hover:border-[#23D48E] hover:-translate-y-2 ${card.bgHover}`}
              >
                <div className="w-14 h-14 bg-[#023344] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-md">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-wide">{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed font-normal">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;