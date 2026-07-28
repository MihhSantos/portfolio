import React, { useState, useEffect, lazy, Suspense } from "react";
import { ChevronDown } from "lucide-react";

const AntigravityParticles = lazy(() => import("./AntigravityParticles"));

const Hero: React.FC = () => {
  const [density, setDensity] = useState(200);
  const [isInteractive, setIsInteractive] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setDensity(isMobile ? 70 : 200);
      setIsInteractive(!isMobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background pt-20 pb-10 lg:py-0"
      role="main"
    >
      {/* Background glowing orbs — decorative only */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0AFF0E]/15 rounded-full blur-[130px] mix-blend-screen pointer-events-none animate-orb-1"
        style={{ willChange: "transform, opacity" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#23D48E]/15 rounded-full blur-[130px] mix-blend-screen pointer-events-none animate-orb-2"
        style={{ willChange: "transform, opacity" }}
      />

      {/* Interactive concentric particle trail */}
      {isMounted && (
        <Suspense fallback={null}>
          <AntigravityParticles
            color1="#0AFF0E"
            color2="#23D48E"
            color3="#023344"
            density={density}
            particlesScale={0.7}
            interactive={isInteractive}
          />
        </Suspense>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8 lg:gap-16 w-full py-4 lg:py-0">

          {/* Left Column: Typography, Badges and Actions */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1 flex flex-col justify-center">

            {/* Introduction Title */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-3 sm:mb-6 tracking-tight leading-tight hero-fade-in"
              style={{ animationDelay: "0ms" }}
            >
              <span className="block text-[#23D48E] text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-3 tracking-widest uppercase">
                Olá, eu sou
              </span>
              <span className="bg-gradient-to-r from-[#0AFF0E] via-[#23D48E] to-white bg-clip-text text-transparent block sm:inline">
                Miriã Santos{" "}
              </span>
            </h1>

            {/* Slogan */}
            <p
              className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-2 sm:mb-4 font-bold tracking-wide hero-fade-in"
              style={{ animationDelay: "80ms" }}
            >
              Analista de Dados | BI Developer
            </p>

            {/* Subtext Detail */}
            <p
              className="text-sm sm:text-base md:text-lg text-gray-300 mb-5 sm:mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed hero-fade-in"
              style={{ animationDelay: "160ms" }}
            >
              Especialista em SQL, Python, Qlik Sense e Power BI. Foco em transformar dados em insights acionáveis para suporte à tomada de decisão e otimização de processos.
            </p>

            {/* Action Buttons */}
            <div
              className="flex flex-row gap-3 justify-center lg:justify-start items-center w-full sm:w-auto hero-fade-in"
              style={{ animationDelay: "240ms" }}
            >
              <button
                aria-label="Conheça meu trabalho"
                id="trabalho"
                onClick={scrollToAbout}
                className="group relative flex-1 sm:flex-none px-4 sm:px-8 py-3 sm:py-4 bg-[#0AFF0E] text-black rounded-full font-extrabold text-sm sm:text-base overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(10,255,14,0.4)] text-center"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                  Conheça meu trabalho
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <a
                href="#contact"
                aria-label="Entre em contato"
                className="flex-1 sm:flex-none px-4 sm:px-8 py-3 sm:py-4 bg-[#023344]/80 border border-[#0AFF0E]/30 hover:bg-[#034d66] text-white rounded-full font-bold text-sm sm:text-base text-center transition-all duration-300 hover:border-[#0AFF0E]/60 hover:scale-105 backdrop-blur-sm shadow-sm"
              >
                Entrar em contato
              </a>
            </div>
          </div>

          {/* Right Column: Photo Card */}
          <div className="flex-1 flex justify-center order-1 lg:order-2">
            <div className="relative group cursor-pointer">
              {/* Backglow Neon Aura */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#0AFF0E] to-[#23D48E] rounded-[1.7rem] sm:rounded-[2.5rem] blur-2xl opacity-40 group-hover:opacity-75 transition-all duration-700 pointer-events-none" />

              {/* 3D Tilted Card Container */}
              <div
                className="relative p-2 sm:p-3.5 bg-[#023344]/90 backdrop-blur-md rounded-[1.5rem] sm:rounded-[2.2rem] border border-[#0AFF0E]/30 shadow-2xl overflow-hidden max-w-[200px] sm:max-w-[260px] lg:max-w-[360px] w-full transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] hover:rotate-1"
              >
                {/* Visual Glass Highlights */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0AFF0E]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#23D48E]/20 to-transparent" />

                {/* Main Profile Photo */}
                <img
                  src="/perfil.webp"
                  alt="Miriã Santos"
                  fetchPriority="high"
                  decoding="async"
                  width={360}
                  height={360}
                  className="w-full h-auto aspect-square rounded-[1.1rem] sm:rounded-[1.8rem] object-cover border border-[#0AFF0E]/20 shadow-inner select-none transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10 pointer-events-none">
        <button
          onClick={scrollToAbout}
          className="text-[#23D48E] hover:text-[#0AFF0E] transition-colors pointer-events-auto animate-bounce-arrow"
          id="scrollDown"
          aria-label="Scroll"
        >
          <ChevronDown size={36} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
