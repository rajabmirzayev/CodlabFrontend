import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { LanguageProvider } from "./context/LanguageContext";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { Stats } from "./components/sections/Stats";
import { Services } from "./components/sections/Services";
import { EvolutionSection } from "./components/sections/EvolutionSection";
import { AILab } from "./components/sections/AILab";
import { Portfolio } from "./components/sections/Portfolio";
import { Process } from "./components/sections/Process";
import { About } from "./components/sections/About";
import { FAQ } from "./components/sections/FAQ";
import { Testimonials } from "./components/sections/Testimonials";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/layout/Footer";
import { AIChat } from "./components/chat/AIChat";

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    if (!isDark) {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  }, [isDark]);

  return (
    <LanguageProvider>
      <div className={`min-h-screen text-[var(--color-text-base)] font-sans cursor-none selection:bg-[var(--color-accent)] selection:text-black bg-[var(--color-bg-base)] transition-colors duration-500`}>
        <CustomCursor />
        <AnimatePresence mode="wait">
          <div key="page-shimmer" className="shimmer fixed top-0 left-0 w-full h-1 z-50" />
          <Navbar key="page-nav" isDark={isDark} onToggle={() => setIsDark(!isDark)} />
          <main key="page-main" className="relative z-10 transition-colors duration-500">
            <Hero />
            <Stats />
            <Services />
            <EvolutionSection />
            <AILab />
            <Portfolio />
            <Process />
            <About />
            <FAQ />
            <Testimonials />
            <Contact />
          </main>
          <Footer key="page-footer" />
          <AIChat key="page-chat" />
        </AnimatePresence>
      </div>
    </LanguageProvider>
  );
}
