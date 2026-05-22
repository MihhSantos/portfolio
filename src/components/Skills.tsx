import React from "react";
import { motion, Variants } from "framer-motion";
import SkillsBackground from "./SkillsBackground";

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Linguagens de Programação",
      skills: [
        {
          name: "C",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/c/c-original.svg",
        },
        {
          name: "C++",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg",
        },
        {
          name: "C#",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/csharp/csharp-original.svg",
        },
        {
          name: "Java",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
        },
        {
          name: "JavaScript",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
        },
        {
          name: "TypeScript",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
        },
        {
          name: "PHP",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg",
        },
        {
          name: "Python",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
        },
        {
          name: "Ruby",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/ruby/ruby-original.svg",
        },
        {
          name: "Swift",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/swift/swift-original.svg",
        },
        {
          name: "Kotlin",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kotlin/kotlin-original.svg",
        },
        {
          name: "Objective-C",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/objectivec/objectivec-plain.svg",
        },
      ],
    },
    {
      title: "Frameworks e Bibliotecas",
      skills: [
        {
          name: "React",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg",
        },
        {
          name: "React Native",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
        },
        {
          name: "Expo",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/expo/expo-original-wordmark.svg",
        },
        {
          name: "Next.js",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
        },
        {
          name: "Vue.js",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original-wordmark.svg",
        },
        {
          name: "Angular",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg",
        },
        {
          name: "Node.js",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg",
        },
        {
          name: "NestJS",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-original.svg",
        },
        {
          name: "Express",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original-wordmark.svg",
        },
        {
          name: "GraphQL",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain-wordmark.svg",
        },
        {
          name: "Prisma",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/prisma/prisma-original.svg",
        },
        {
          name: "Sequelize",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/sequelize/sequelize-original.svg",
        },
        {
          name: "Laravel",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/laravel/laravel-original.svg",
        },
        {
          name: "Redux",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg",
        },
        {
          name: "Tailwind",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
        },
        {
          name: "Chakra UI",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/chakraui/chakraui-original.svg",
        },
        {
          name: "Zustand",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/zustand/zustand-original.svg",
        },
        {
          name: "Bootstrap",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-plain-wordmark.svg",
        },
        {
          name: "Vite",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg",
        },
        {
          name: "Spring",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg",
        },
        {
          name: "Django",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/django/django-plain.svg",
        },
        {
          name: "FastAPI",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg",
        },
        {
          name: "Flask",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/flask/flask-original.svg",
        },
        {
          name: ".NET",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/dot-net/dot-net-original-wordmark.svg",
        },
        {
          name: "Pandas",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg",
        },
      ],
    },
    {
      title: "Bancos de Dados",
      skills: [
        {
          name: "PostgreSQL",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original-wordmark.svg",
        },
        {
          name: "MySQL",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg",
        },
        {
          name: "MongoDB",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg",
        },
        {
          name: "Oracle",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg",
        },
        {
          name: "SQL Server",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
        },
        {
          name: "SQLite",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/sqlite/sqlite-original.svg",
        },
        {
          name: "Redis",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
        },
        {
          name: "Supabase",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/supabase/supabase-original.svg",
        },
      ],
    },
    {
      title: "Outras Tecnologias",
      skills: [
        {
          name: "AWS",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
        },
        {
          name: "Google Cloud",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/googlecloud/googlecloud-original.svg",
        },
        {
          name: "Azure",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg",
        },
        {
          name: "Azure DevOps",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azuredevops/azuredevops-original.svg",
        },
        {
          name: "Docker",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original-wordmark.svg",
        },
        {
          name: "Kubernetes",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
        },
        {
          name: "Git",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
        },
        {
          name: "Firebase",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/firebase/firebase-plain.svg",
        },
        {
          name: "Vercel",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vercel/vercel-original.svg",
        },
        {
          name: "WordPress",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/wordpress/wordpress-plain.svg",
        },
        {
          name: "Cloudflare",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflare/cloudflare-original.svg",
        },
        {
          name: "Jenkins",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg",
        },
        {
          name: "Jest",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jest/jest-plain.svg",
        },
        {
          name: "Figma",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg",
        },
        {
          name: "Heroku",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/heroku/heroku-original.svg",
        },
        {
          name: "Ngrok",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/ngrok/ngrok-original.svg",
        },
        {
          name: "Swagger",
          icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/swagger/swagger-original.svg",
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
      className="relative py-24 bg-surface/30 overflow-hidden"
    >
      {/* Animated Section Divider */}
      <div className="absolute top-0 left-0 right-0 w-full pointer-events-none z-20 overflow-hidden h-24">
        {/* Soft background transition gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] to-transparent h-full opacity-100" />
        
        {/* The thin divider line base */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#E70149]/40 via-[#03E5FB]/50 to-[#E70149]/40" />
        
        {/* Laser lights sliding along the line */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full animate-laser-1">
            <div className="absolute right-0 top-0 h-full w-[250px] bg-gradient-to-r from-transparent via-[#03E5FB] to-transparent" />
          </div>
          <div className="absolute top-0 left-0 w-full h-full animate-laser-2">
            <div className="absolute right-0 top-0 h-full w-[200px] bg-gradient-to-r from-transparent via-[#E70149] to-transparent" />
          </div>
        </div>
        
        {/* Neon glow effect */}
        <div className="absolute top-0 left-0 right-0 h-[8px] bg-gradient-to-r from-[#E70149]/15 via-[#03E5FB]/25 to-[#E70149]/15 blur-[4px] origin-top animate-pulse-glow-full" />
      </div>

      {/* Interactive technical web background */}
      <SkillsBackground 
        colorNodes="#03E5FB" 
        colorLines="#E70149" 
        density={150} 
        maxOpacityNodes={0.45} 
        maxOpacityLines={0.25} 
      />

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E70149]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Minhas{" "}
            <span className="bg-gradient-to-r from-[#E70149] to-[#03E5FB] bg-clip-text text-transparent">
              Habilidades
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#E70149] to-[#03E5FB] mx-auto rounded-full decoration-glow"></div>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 lg:p-12 border border-white/5"
            >
              <h3 className="text-2xl font-bold text-white mb-10 text-center tracking-wide">
                {category.title}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    variants={itemVariants}
                    className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#03E5FB]/50 hover:bg-white/10 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(3,229,251,0.2)]"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-14 h-14 mb-4 p-2 bg-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          loading="lazy"
                          decoding="async"
                          width={40}
                          height={40}
                          className="w-10 h-10 object-contain drop-shadow-md"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 glass-card rounded-3xl p-10 border border-[#E70149]/20 shadow-[0_0_30px_rgba(231,1,73,0.1)] relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#E70149]/10 to-[#03E5FB]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-3xl font-bold text-white mb-10 text-center flex items-center justify-center gap-3">
            <span className="w-8 h-1 bg-gradient-to-r from-[#E70149] to-[#03E5FB] rounded-full hidden sm:block"></span>
            Idiomas
            <span className="w-8 h-1 bg-gradient-to-r from-[#E70149] to-[#03E5FB] rounded-full hidden sm:block"></span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto relative z-10">
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
              <h4 className="text-xl font-bold text-white mb-3">Português</h4>
              <p className="text-[#03E5FB] text-lg font-medium">Nativo</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-colors">
              <h4 className="text-xl font-bold text-white mb-3">Espanhol</h4>
              <p className="text-[#03E5FB] text-lg font-medium">
                Intermediário
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Section Divider (Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none z-20 overflow-hidden h-24">
        {/* Soft background transition gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] to-transparent h-full opacity-100" />
        
        {/* The thin divider line base */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#E70149]/40 via-[#03E5FB]/50 to-[#E70149]/40" />
        
        {/* Laser lights sliding along the line */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full animate-laser-1">
            <div className="absolute right-0 top-0 h-full w-[250px] bg-gradient-to-r from-transparent via-[#03E5FB] to-transparent" />
          </div>
          <div className="absolute top-0 left-0 w-full h-full animate-laser-2">
            <div className="absolute right-0 top-0 h-full w-[200px] bg-gradient-to-r from-transparent via-[#E70149] to-transparent" />
          </div>
        </div>
        
        {/* Neon glow effect */}
        <div className="absolute bottom-0 left-0 right-0 h-[8px] bg-gradient-to-r from-[#E70149]/15 via-[#03E5FB]/25 to-[#E70149]/15 blur-[4px] origin-bottom animate-pulse-glow-full" />
      </div>
    </section>
  );
};

export default Skills;
