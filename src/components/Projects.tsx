import React from "react";
import { motion, Variants } from "framer-motion";
import ProjectsBackground from "./ProjectsBackground";
import {
  ExternalLink,
  Github,
  Terminal,
  Package,
  /*FileCode2,*/
  BookOpen,
} from "lucide-react";

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Carry AI",
      description:
        "Minha IA personalizada estilo ChatGPT, desenvolvida com tecnologias modernas para oferecer uma experiência conversacional inteligente e intuitiva.",
      icon: <img src="/Carry sem fundo.webp" width={40} height={40} alt="Carry" className="drop-shadow-lg" />,
      link: "https://carry-br.jhowtech.com.br/",
      github: null,
      technologies: [
        "React",
        "Node.js",
        "TypeScript",
        "Tailwind CSS",
        "Prism Themes",
        "Vite",
      ],
      color: "from-gray-800 to-gray-700",
      glowColor: "rgba(255, 0, 95, 0.4)",
    },
    {
      title: "On News",
      description:
        "Aplicação web moderna que combina o consumo de notícias em tempo real com interações sociais. É uma Progressive Web App (PWA) instalável nativamente.",
      icon: <img src="/logoSF.webp" width={40} height={40} alt="OnNews" className="drop-shadow-lg" />,
      link: "https://on-news-br.jhowtech.com.br/",
      github: "https://github.com/JHOW2004/On-News",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Firebase",
        "Vite",
      ],
      color: "from-zinc-800 to-zinc-700",
      glowColor: "rgba(9, 225, 225, 0.4)",
    },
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
      color: "from-gray-800 to-gray-700",
      glowColor: "rgba(255, 210, 0, 0.4)",
    },
    {
      title: "StudyFlow",
      description:
        "Plataforma de estudos para organizar seu cronograma e ajudá-lo a estudar com geração de flashcards com inteligência artificial.",
      icon: <BookOpen className="w-8 h-8 text-white drop-shadow-lg" />,
      link: "https://study-flow-blue.vercel.app/",
      github: null,
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Gemini IA",
        "Firebase",
      ],
      color: "from-[#2563eb] to-[#1d4ed8]",
      glowColor: "rgba(37, 99, 235, 0.4)",
    },
    {
      title: "Carry CLI",
      description:
        "Versão CLI da minha IA para usar diretamente no terminal. Permite interações rápidas e eficientes com a IA através da linha de comando.",
      icon: <Terminal className="w-8 h-8 text-black drop-shadow-lg" />,
      link: null,
      github: "https://github.com/JHOW2004/carry-cli",
      technologies: ["Node.js", "CLI", "JavaScript", "NPM Package"],
      color: "from-[#03E5FB] to-[#02b3c4]",
      glowColor: "rgba(3, 229, 251, 0.4)",
    },
    {
      title: "Blobfy",
      description:
        "Biblioteca JavaScript para transformar qualquer imagem em blob de forma simples e eficiente. Ideal para manipulação de imagens na web.",
      icon: <Package className="w-8 h-8 text-white drop-shadow-lg" />,
      link: null,
      github: "https://github.com/JHOW2004/blobfy",
      technologies: [
        "JavaScript",
        "NPM Package",
        "Image Processing",
        "Web APIs",
      ],
      color: "from-[#F55501] to-[#c24301]",
      glowColor: "rgba(245, 85, 1, 0.4)",
    },
    /*{
      title: "J-Code-Essentials",
      description:
        "Extensão para VS Code que oferece uma ampla variedade de snippets de código para acelerar o desenvolvimento em JS, SQL, HTML, CSS e React.",
      icon: <FileCode2 className="w-8 h-8 text-white drop-shadow-lg" />,
      link: null,
      github: "https://github.com/JHOW2004/J-Code-Essentials/",
      technologies: ["VS Code API", "Snippets", "JSON"],
      color: "from-[#5100FF] to-[#3a00b8]",
      glowColor: "rgba(81, 0, 255, 0.4)",
    },*/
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
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#E70149]/5 rounded-full blur-[150px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#03E5FB]/5 rounded-full blur-[150px] pointer-events-none" 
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
            Meus <span className="text-[#E70149]">Projetos</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#E70149] to-[#03E5FB] mx-auto rounded-full decoration-glow mb-8"></div>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Alguns dos projetos pessoais que desenvolvi, demonstrando minha
            paixão por inovação e tecnologia. Cada projeto representa uma
            solução única para problemas reais.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden flex flex-col h-full"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl pointer-events-none"
                style={{ background: project.glowColor }}
              />
              
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`flex-shrink-0 inline-flex p-3 rounded-2xl bg-gradient-to-br ${project.color} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                  style={{ boxShadow: `0 10px 25px -5px ${project.glowColor}` }}
                >
                  <div className="flex items-center justify-center w-10 h-10">{project.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#03E5FB] transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
              
              <p className="text-gray-400 mb-8 leading-relaxed flex-grow line-clamp-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8 content-start h-[100px] overflow-hidden">
                {project.technologies.slice(0, 5).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1.5 bg-white/5 backdrop-blur-sm text-gray-300 rounded-lg text-xs font-medium border border-white/5 group-hover:border-white/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="px-3 py-1.5 bg-white/5 backdrop-blur-sm text-gray-400 rounded-lg text-xs font-medium border border-white/5">
                    +{project.technologies.length - 5}
                  </span>
                )}
              </div>

              <div className="flex gap-4 mt-auto pt-4 border-t border-white/5">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver projeto ${project.title}`}
                    className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-[#E70149] to-[#c2013d] text-white rounded-xl font-medium hover:shadow-[0_0_20px_rgba(231,1,73,0.4)] transition-all duration-300 relative overflow-hidden group/btn"
                  >
                    <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full skew-x-12 group-hover/btn:animate-[shimmer_1.5s_infinite]"></span>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    <span className="text-sm">Visitar</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub de ${project.title}`}
                    className="flex-1 flex items-center justify-center px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    <span className="text-sm">Código</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#E70149] to-[#03E5FB] rounded-3xl blur-md opacity-20"></div>
          <div className="glass-card p-10 md:p-12 rounded-3xl relative border border-white/10 text-center overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#03E5FB]/20 rounded-full blur-[50px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#E70149]/20 rounded-full blur-[50px] pointer-events-none" />
            
            <h3 className="text-3xl font-black text-white mb-6">
              Projetos Empresariais
            </h3>
            <p className="text-gray-300 mb-10 leading-relaxed max-w-4xl mx-auto text-lg">
              Através da{" "}
              <span className="text-[#E70149] font-bold">
                Jhow Technology
              </span>
              , já desenvolvi dezenas de projetos para diversos clientes,
              incluindo webapps, aplicativos mobile, ERPs e páginas estáticas. O
              maior projeto foi o{" "}
              <span className="text-[#03E5FB] font-semibold bg-[#03E5FB]/10 px-2 py-0.5 rounded">ALI Academy</span>{" "}
              para o Sebrae.
            </p>
            <div className="flex justify-center">
              <a
                href="#contact"
                aria-label="Ir para seção de contato"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#E70149] to-[#03E5FB] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center gap-2">
                  Vamos conversar sobre seu projeto
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
