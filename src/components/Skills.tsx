import React from "react";
import { motion, Variants } from "framer-motion";
import SkillsBackground from "./SkillsBackground";

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Business Intelligence",
      skills: [
        {
          name: "Qlik Sense (Avançado)",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/qlik/qlik-original.svg",
          fallbackSvg: true,
        },
        {
          name: "Power BI (DAX & Query)",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/powerbi/powerbi-original.svg",
        },
        {
          name: "Storytelling com Dados",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/grafana/grafana-original.svg",
        },
      ],
    },
    {
      title: "Linguagens & Análise",
      skills: [
        {
          name: "SQL (CTEs & Joins)",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azuresqldatabase/azuresqldatabase-plain.svg",
        },
        {
          name: "Python",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
        },
        {
          name: "Pandas",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg",
        },
        {
          name: "NumPy",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg",
        },
        {
          name: "Linguagem R",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/r/r-original.svg",
        },
      ],
    },
    {
      title: "Bancos de Dados & Modelagem",
      skills: [
        {
          name: "MySQL",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg",
        },
        {
          name: "PostgreSQL",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original-wordmark.svg",
        },
        {
          name: "Oracle",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg",
        },
        {
          name: "Star Schema & Snowflake",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/snowflake/snowflake-original.svg",
        },
      ],
    },
    {
      title: "Engenharia & Tecnologia",
      skills: [
        {
          name: "ETL & Pipelines",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apache/apache-original.svg",
        },
        {
          name: "Integração de APIs",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg",
        },
        {
          name: "Git / GitHub",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
        },
        {
          name: "Node.js",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
        },
      ],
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
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-24 bg-[#000000] overflow-hidden"
    >
      {/* Animated Section Divider */}
      <div className="absolute top-0 left-0 right-0 w-full pointer-events-none z-20 overflow-hidden h-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] to-transparent h-full opacity-100" />
        
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#0AFF0E]/40 via-[#23D48E]/50 to-[#0AFF0E]/40" />
        
        <div className="absolute top-0 left-0 right-0 h-[1.5px] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full animate-laser-1">
            <div className="absolute right-0 top-0 h-full w-[250px] bg-gradient-to-r from-transparent via-[#0AFF0E] to-transparent" />
          </div>
          <div className="absolute top-0 left-0 w-full h-full animate-laser-2">
            <div className="absolute right-0 top-0 h-full w-[200px] bg-gradient-to-r from-transparent via-[#23D48E] to-transparent" />
          </div>
        </div>
        
        <div className="absolute top-0 left-0 right-0 h-[8px] bg-gradient-to-r from-[#0AFF0E]/15 via-[#23D48E]/25 to-[#0AFF0E]/15 blur-[4px] origin-top animate-pulse-glow-full" />
      </div>

      {/* Interactive technical web background */}
      <SkillsBackground 
        colorNodes="#0AFF0E" 
        colorLines="#23D48E" 
        density={150} 
        maxOpacityNodes={0.45} 
        maxOpacityLines={0.25} 
      />

      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0AFF0E]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Hard{" "}
            <span className="bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] mx-auto rounded-full decoration-glow"></div>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 lg:p-12 border border-[#0AFF0E]/20 bg-[#023344]/80"
            >
              <h3 className="text-2xl font-bold text-white mb-10 text-center tracking-wide">
                {category.title}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-center"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    variants={itemVariants}
                    className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#0AFF0E]/50 hover:bg-[#023344] transition-all duration-300 group hover:shadow-[0_0_20px_rgba(10,255,14,0.2)]"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-14 h-14 mb-4 p-2 bg-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0AFF0E]/20 transition-all duration-300 border border-white/5">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          loading="lazy"
                          decoding="async"
                          width={40}
                          height={40}
                          onError={(e) => {
                            // Fallback image if DevIcon doesn't exist for exact URL
                            (e.target as HTMLImageElement).src = "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg";
                          }}
                          className="w-10 h-10 object-contain drop-shadow-md"
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-200 group-hover:text-[#0AFF0E] transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Section Divider (Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none z-20 overflow-hidden h-24">
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] to-transparent h-full opacity-100" />
        
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#0AFF0E]/40 via-[#23D48E]/50 to-[#0AFF0E]/40" />
        
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full animate-laser-1">
            <div className="absolute right-0 top-0 h-full w-[250px] bg-gradient-to-r from-transparent via-[#0AFF0E] to-transparent" />
          </div>
          <div className="absolute top-0 left-0 w-full h-full animate-laser-2">
            <div className="absolute right-0 top-0 h-full w-[200px] bg-gradient-to-r from-transparent via-[#23D48E] to-transparent" />
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-[8px] bg-gradient-to-r from-[#0AFF0E]/15 via-[#23D48E]/25 to-[#0AFF0E]/15 blur-[4px] origin-bottom animate-pulse-glow-full" />
      </div>
    </section>
  );
};

export default Skills;
