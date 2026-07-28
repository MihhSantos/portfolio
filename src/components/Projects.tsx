import React from "react";
import { motion, Variants } from "framer-motion";
import ProjectsBackground from "./ProjectsBackground";
import { ExternalLink } from "lucide-react";

const Projects: React.FC = () => {
  const projects = [
    {
      title: "TicoVsTeco",
      description:
        "Desafie seus amigos no modo online com salas em tempo real ou enfrente o Bot inteligente no Tico vs Teco! Um jogo da velha rankeado competitivo com placar global de jogadores.",
      icon: <img src="/TicoVsTeco.webp" width={40} height={40} alt="TicoVsTeco" className="drop-shadow-lg" />,
      link: "https://tico-vs-teco.jhowtech.com.br/",
      github: null,
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Gemini IA",
        "Firebase",
      ],
      color: "from-[#023344] to-[#034d66]",
      glowColor: "rgba(10, 255, 14, 0.4)",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden" role="banner">
      {/* Dynamic soft floating bokeh background */}
      <ProjectsBackground />

      {/* Background decoration */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#0AFF0E]/5 rounded-full blur-[150px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#23D48E]/5 rounded-full blur-[150px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Meu <span className="bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] bg-clip-text text-transparent">Projeto</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] mx-auto rounded-full decoration-glow mb-8"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Projeto em destaque demonstrando aplicação de lógica, interatividade e tecnologia.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex justify-center max-w-xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-8 sm:p-10 rounded-3xl border border-[#0AFF0E]/30 bg-[#023344]/80 hover:border-[#0AFF0E]/60 transition-all duration-500 group relative overflow-hidden flex flex-col w-full shadow-2xl"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl pointer-events-none"
                style={{ background: project.glowColor }}
              />
              
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`flex-shrink-0 inline-flex p-3 rounded-2xl bg-gradient-to-br ${project.color} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg border border-[#0AFF0E]/30`}
                  style={{ boxShadow: `0 10px 25px -5px ${project.glowColor}` }}
                >
                  <div className="flex items-center justify-center w-10 h-10">{project.icon}</div>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#0AFF0E] transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
              
              <p className="text-gray-200 mb-8 leading-relaxed text-base sm:text-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3.5 py-1.5 bg-black/40 text-[#23D48E] rounded-xl text-xs font-bold border border-[#0AFF0E]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-auto pt-4 border-t border-white/10">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver projeto ${project.title}`}
                    className="w-full flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] text-black rounded-2xl font-extrabold hover:shadow-[0_0_25px_rgba(10,255,14,0.4)] transition-all duration-300 relative overflow-hidden group/btn text-base"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    <span>Visitar Projeto</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
