import React, { useEffect, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [loaderFading, setLoaderFading] = useState(false);
  const [showName, setShowName] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // 2.0s: Fade out the SVG chip loader
    const loaderTimer = setTimeout(() => {
      setLoaderFading(true);
    }, 2450);

    // 2.4s: Mount and show the centered Hero-style Miriã Santos text
    const nameTimer = setTimeout(() => {
      setShowName(true);
    }, 2600);

    // 5.2s: Start screen fade-out
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 5300);

    // 6.0s: Finish splash screen and reveal portfolio
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      clearTimeout(loaderTimer);
      clearTimeout(nameTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#000000] flex items-center justify-center transition-opacity duration-800 ease-in-out px-4 overflow-hidden ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background ambient glowing orbs */}
      <div className="absolute w-[600px] h-[600px] bg-[#0AFF0E]/15 rounded-full blur-[160px] pointer-events-none animate-orb-1" />
      <div className="absolute w-[600px] h-[600px] bg-[#23D48E]/15 rounded-full blur-[160px] pointer-events-none animate-orb-2" />

      {/* Grid overlay container to force EXACT dead center alignment */}
      <div className="relative z-10 grid grid-cols-1 grid-rows-1 place-items-center w-full h-full max-w-5xl mx-auto">
        
        {/* Phase 1: SVG Chip Loader (0.0s -> 2.4s) */}
        {!showName && (
          <div
            className={`col-start-1 row-start-1 flex flex-col items-center justify-center max-w-2xl w-full transition-all duration-400 transform ${
              loaderFading ? "opacity-0 scale-90" : "opacity-100 scale-100"
            }`}
          >
            <div className="splash-loader w-full">
              <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <defs>
                  <linearGradient id="chipGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#023344"></stop>
                    <stop offset="100%" stopColor="#000000"></stop>
                  </linearGradient>

                  <linearGradient id="textGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0AFF0E"></stop>
                    <stop offset="50%" stopColor="#FFFFFF"></stop>
                    <stop offset="100%" stopColor="#23D48E"></stop>
                  </linearGradient>

                  <linearGradient id="pinGradient" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="#0AFF0E"></stop>
                    <stop offset="50%" stopColor="#23D48E"></stop>
                    <stop offset="100%" stopColor="#023344"></stop>
                  </linearGradient>
                </defs>

                <g id="traces">
                  <path d="M100 100 H200 V210 H326" className="trace-bg"></path>
                  <path d="M100 100 H200 V210 H326" className="trace-flow purple"></path>

                  <path d="M80 180 H180 V230 H326" className="trace-bg"></path>
                  <path d="M80 180 H180 V230 H326" className="trace-flow blue"></path>

                  <path d="M60 260 H150 V250 H326" className="trace-bg"></path>
                  <path d="M60 260 H150 V250 H326" className="trace-flow yellow"></path>

                  <path d="M100 350 H200 V270 H326" className="trace-bg"></path>
                  <path d="M100 350 H200 V270 H326" className="trace-flow green"></path>

                  <path d="M700 90 H560 V210 H474" className="trace-bg"></path>
                  <path d="M700 90 H560 V210 H474" className="trace-flow blue"></path>

                  <path d="M740 160 H580 V230 H474" className="trace-bg"></path>
                  <path d="M740 160 H580 V230 H474" className="trace-flow green"></path>

                  <path d="M720 250 H590 V250 H474" className="trace-bg"></path>
                  <path d="M720 250 H590 V250 H474" className="trace-flow red"></path>

                  <path d="M680 340 H570 V270 H474" className="trace-bg"></path>
                  <path d="M680 340 H570 V270 H474" className="trace-flow yellow"></path>
                </g>

                <rect
                  x="330"
                  y="190"
                  width="140"
                  height="100"
                  rx="20"
                  ry="20"
                  fill="url(#chipGradient)"
                  stroke="#0AFF0E"
                  strokeWidth="2"
                  filter="drop-shadow(0 0 12px rgba(10,255,14,0.4))"
                ></rect>

                <g>
                  <rect
                    x="322"
                    y="205"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="322"
                    y="225"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="322"
                    y="245"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="322"
                    y="265"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                </g>

                <g>
                  <rect
                    x="470"
                    y="205"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="470"
                    y="225"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="470"
                    y="245"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                  <rect
                    x="470"
                    y="265"
                    width="8"
                    height="10"
                    fill="url(#pinGradient)"
                    rx="2"
                  ></rect>
                </g>

                <text
                  x="400"
                  y="240"
                  fontFamily="Inter, sans-serif"
                  fontSize="22"
                  fontWeight="bold"
                  fill="url(#textGradient)"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  style={{ filter: "drop-shadow(0 0 8px rgba(10,255,14,0.6))" }}
                >
                  Loading
                </text>

                <circle cx="100" cy="100" r="5" fill="#000000" stroke="#0AFF0E" strokeWidth="1.5"></circle>
                <circle cx="80" cy="180" r="5" fill="#000000" stroke="#23D48E" strokeWidth="1.5"></circle>
                <circle cx="60" cy="260" r="5" fill="#000000" stroke="#00ccff" strokeWidth="1.5"></circle>
                <circle cx="100" cy="350" r="5" fill="#000000" stroke="#0AFF0E" strokeWidth="1.5"></circle>

                <circle cx="700" cy="90" r="5" fill="#000000" stroke="#00ccff" strokeWidth="1.5"></circle>
                <circle cx="740" cy="160" r="5" fill="#000000" stroke="#0AFF0E" strokeWidth="1.5"></circle>
                <circle cx="720" cy="250" r="5" fill="#000000" stroke="#23D48E" strokeWidth="1.5"></circle>
                <circle cx="680" cy="340" r="5" fill="#000000" stroke="#0AFF0E" strokeWidth="1.5"></circle>
              </svg>
            </div>
          </div>
        )}

        {/* Phase 2: Centered Hero-style "Olá, eu sou Miriã Santos" Title (2.4s -> 5.2s) */}
        {showName && (
          <div className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center max-w-4xl w-full px-4 hero-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-3 sm:mb-6 tracking-tight leading-tight">
              <span className="block text-[#23D48E] text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-3 tracking-widest uppercase">
                Olá, eu sou
              </span>
              <span className="bg-gradient-to-r from-[#0AFF0E] via-[#23D48E] to-white bg-clip-text text-transparent block">
                Miriã Santos
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-2 sm:mb-4 font-bold tracking-wide">
              Analista de Dados | BI Developer
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default SplashScreen;
