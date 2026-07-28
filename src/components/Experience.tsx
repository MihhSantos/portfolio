import React from "react";
import { Calendar, MapPin, Building } from "lucide-react";
import { motion } from "framer-motion";
import ExperienceBackground from "./ExperienceBackground";

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Analista de Dados Jr I",
      company: "Confiança Supermercados",
      period: "Jan 2025 – Atual",
      location: "Varejo",
      description: [
        "Desenvolvimento de dashboards executivos em Qlik Sense para acompanhamento de KPIs financeiros e operacionais do varejo.",
        "Otimização de consultas SQL/MySQL para grandes volumes de dados, reduzindo tempo de resposta e aumentando confiabilidade dos relatórios.",
        "Implementação de pipelines automatizados de extração e tratamento de dados, eliminando processos manuais recorrentes.",
        "Análise de indicadores logísticos para identificação de gargalos e oportunidades de redução de custos.",
      ],
      current: true,
    },
    {
      title: "Estagiária de Análise de Dados",
      company: "Confiança Supermercados",
      period: "2024 – 2025",
      location: "Varejo",
      description: [
        "Extração e tratamento de dados em SQL e apoio na construção de dashboards em Qlik Sense.",
        "Documentação de processos analíticos e mapeamento de fontes de dados corporativas.",
      ],
      current: false,
    },
    {
      title: "Estagiária de Análise de Dados",
      company: "Unindo Logística",
      period: "2022 – 2024",
      location: "Logística",
      description: [
        "Desenvolvimento de automações em Python para geração de relatórios gerenciais, reduzindo esforço operacional.",
        "Análises estatísticas em R para identificação de padrões logísticos e performance de transporte.",
        "Criação de dashboards em Power BI para monitoramento de OTIF, lead time e custos de frete.",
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
      {/* Dynamic stage spotlight show background */}
      <ExperienceBackground />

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
            <span className="bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] bg-clip-text text-transparent">
              Profissional
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] mx-auto rounded-full decoration-glow"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px h-full w-1 bg-gradient-to-b from-[#0AFF0E] to-[#23D48E] opacity-30 rounded-full"></div>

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
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#000000] rounded-full border-4 border-[#0AFF0E] shadow-[0_0_15px_rgba(10,255,14,0.6)] z-20"></div>

                  {/* Content */}
                  <div
                    className={`w-full min-w-0 ml-12 md:ml-0 md:w-1/2 ${isEven ? "md:pr-16 md:text-left" : "md:pl-16 md:text-left"}`}
                  >
                    <div className="glass-card p-8 rounded-2xl border border-[#0AFF0E]/20 hover:border-[#0AFF0E]/40 transition-all duration-300 group">
                      <div
                        className={`flex flex-wrap items-center gap-3 mb-4 justify-start`}
                      >
                        {exp.current && (
                          <span className="bg-[#0AFF0E]/20 border border-[#0AFF0E]/40 text-[#0AFF0E] text-xs px-3 py-1 rounded-full font-bold tracking-wide">
                            Atual
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-[#23D48E] bg-[#023344] px-3 py-1 rounded-full backdrop-blur-sm border border-[#0AFF0E]/20">
                          <Calendar size={14} />
                          <span className="text-sm font-medium">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 tracking-wide group-hover:text-[#0AFF0E] transition-colors duration-300">
                        {exp.title}
                      </h3>

                      <div
                        className={`flex flex-wrap gap-4 mb-6 text-gray-300 justify-start`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Building
                            size={16}
                            className="text-[#0AFF0E] shrink-0"
                          />
                          <span className="font-semibold text-white">
                            {exp.company}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 min-w-0">
                          <MapPin
                            size={16}
                            className="text-[#23D48E] shrink-0"
                          />
                          <span className="text-sm text-gray-300">
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {exp.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="text-gray-300 text-sm leading-relaxed flex gap-2 justify-start"
                          >
                            <span className="text-[#0AFF0E] mt-1 flex-shrink-0">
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
