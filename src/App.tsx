import { useState, Suspense, lazy, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SplashScreen from "./components/SplashScreen";

// Lazy loading components below the fold for performance
const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [splashFinished, setSplashFinished] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (splashFinished) {
      const timer = setTimeout(() => setIsMounted(true), 100);
      return () => clearTimeout(timer);
    }
  }, [splashFinished]);

  return (
    <div className="min-h-screen bg-background text-primary overflow-hidden">
      {!splashFinished ? (
        <SplashScreen onComplete={() => setSplashFinished(true)} />
      ) : (
        <>
          <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          <Hero />
          
          {isMounted && (
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><div className="w-12 h-12 border-4 border-[#0AFF0E] border-t-transparent rounded-full animate-spin"></div></div>}>
              <About />
              <Experience />
              <Skills />
              <Projects />
              <Contact />
              <Footer />
            </Suspense>
          )}
        </>
      )}
    </div>
  );
}

export default App;
