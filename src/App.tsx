import { useState, Suspense, lazy } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";

// Lazy loading components below the fold for performance
const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));
const ChatBot = lazy(() => import("./components/ChatBot"));

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-primary overflow-hidden">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><div className="w-12 h-12 border-4 border-[#03E5FB] border-t-transparent rounded-full animate-spin"></div></div>}>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
        <ChatBot />
      </Suspense>
    </div>
  );
}

export default App;
