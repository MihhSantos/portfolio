import React from "react";
import { Calendar, MapPin, Building } from "lucide-react";
import { motion } from "framer-motion";

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Desenvolvedor Full Stack",
      company: "Buildbox IT Solutions",
      period: "Fevereiro 2026 - Atual",
      location: "Remoto",
      description: [
        "Responsável por atualizar e implementar aplicativos mobile e aplicações backend (microserviços)",
        "Tecnologias: React Native, Expo, Tamagui, Zustand, Node, NestJS, Firebase, Azure e SAP HANA",
      ],
      current: true,
    },
    {
      title: "Autônomo",
      company: "Jhow Technology",
      period: "Abril 2022 - Atual",
      location: "Bauru, SP",
      description: [
        "Criei diversos WebApps, aplicativos, ERPs e páginas estáticas para diversos clientes, sendo o maior dele o Sebrae no projeto ALI Academy",
        "Tecnologias: React, React Native, Next, Vite, Node, GraphQL, Google Cloud, AWS, Vercel, Oracle DB e SQL Server",
      ],
      current: true,
    },
    {
      title: "Desenvolvedor Full Stack",
      company: "Odontologia Sin Fronteras Treinamentos",
      period: "Julho 2023 - Dezembro 2025",
      location: "Bauru, SP",
      description: [
        "Responsável por cuidar de todas a infraestrutura de software da empresa, desenvolvendo soluções internas para automatizar e simplificar processos",
        "Criei diversos WebApps para os alunos da instituição, para diversas finalidades, fazendo com que a experiência dos usuários fosse imersivas e agradável",
        "Tecnologias: React, React Native, Node, GraphQL, Laravel, Google Cloud, PostgreSQL, Python",
      ],
      current: false,
    },
    {
      title: "Programador Web",
      company: "Agência 7AB",
      period: "Junho 2022 - Julho 2023",
      location: "Bauru, SP",
      description: [
        "Responsável pelo projeto que culminou na criação do app que é utilizado por toda instituição para envio de atividades acadêmicas",
        "Desenvolvi diversas páginas web para lançamentos de produtos digitais",
        "Tecnologias: React, React Native, Node, Wordpress, Google Cloud, Azure",
      ],
      current: false,
    },
    {
      title: "Programador Mobile",
      company: "Honorio Advocacia",
      period: "Janeiro 2021 - Junho 2022",
      location: "Bauru, SP",
      description: [
        "Responsável pelo projeto de ERP integrado a um app para auxiliar os clientes da empresa",
        "Desenvolvi um início de app para a criação de uma rede de relacionamentos dos clientes para a Empresa",
        "Tecnologias: React, React Native, Node, AWS",
      ],
      current: false,
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 bg-background relative overflow-hidden"
      role="contentinfo"
    >
      {/* Background decoration */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-0 w-64 h-64 bg-[#E70149]/10 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#03E5FB]/10 rounded-full blur-[100px] pointer-events-none"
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
            Experiência{" "}
            <span className="bg-gradient-to-r from-[#E70149] to-[#03E5FB] bg-clip-text text-transparent">
              Profissional
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#E70149] to-[#03E5FB] mx-auto rounded-full decoration-glow"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px h-full w-1 bg-gradient-to-b from-[#E70149] to-[#03E5FB] opacity-30 rounded-full"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    delay: index * 0.1,
                  }}
                  className={`relative flex items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-black rounded-full border-4 border-[#03E5FB] shadow-[0_0_15px_rgba(3,229,251,0.5)] z-20"></div>

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? "md:pr-16 md:text-left" : "md:pl-16 md:text-left"}`}
                  >
                    <div className="glass-card p-8 rounded-2xl hover:border-white/20 transition-all duration-300 group">
                      <div
                        className={`flex flex-wrap items-center gap-3 mb-4 justify-start`}
                      >
                        {exp.current && (
                          <span className="bg-gradient-to-r from-[#E70149]/20 to-[#03E5FB]/20 border border-white/10 text-white text-xs px-3 py-1 rounded-full font-medium tracking-wide">
                            Atual
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-[#03E5FB] bg-white/5 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                          <Calendar size={14} />
                          <span className="text-sm font-medium">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 tracking-wide group-hover:text-[#03E5FB] transition-colors duration-300">
                        {exp.title}
                      </h3>

                      <div
                        className={`flex flex-wrap gap-4 mb-6 text-gray-400 justify-start`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Building
                            size={16}
                            className="text-[#E70149] shrink-0"
                          />
                          <span className="font-medium text-gray-300 truncate">
                            {exp.company}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <MapPin
                            size={16}
                            className="text-[#E70149] shrink-0"
                          />
                          <span className="text-sm truncate">
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {exp.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="text-gray-400 text-sm leading-relaxed flex gap-2 justify-start"
                          >
                            <span className="text-[#03E5FB] mt-1 flex-shrink-0">
                              •
                            </span>
                            <span className="text-left flex-1">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
