import React from "react";
import Navigation from "./components/Navigation";
import { useIntersectionObserver } from "./hooks/useIntersectionObserver";
import { useScrollToTop } from "./hooks/useScrollToTop";
import { useTheme } from "./hooks/useTheme";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Project";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const App: React.FC = () => {
  const hasAnimated = useIntersectionObserver();
  const showScrollTop = useScrollToTop();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f4f5f7] text-[#111315] dark:bg-[#111315] dark:text-[#f4f4f5] selection:bg-[#ff7a18]/30 selection:text-[#ff7a18] dark:selection:text-white transition-colors duration-300">
      {/* Subtle Grid + Ambient Orange Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 bg-tech-grid" />
      <div className="pointer-events-none fixed -top-16 -left-24 h-80 w-80 rounded-full bg-[#ff7a18]/12 dark:bg-[#ff7a18]/18 blur-[110px]" />
      <div className="pointer-events-none fixed top-1/2 -right-28 h-96 w-96 rounded-full bg-[#ff7a18]/10 dark:bg-[#ff7a18]/14 blur-[120px]" />
      <div className="pointer-events-none fixed -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#ff7a18]/10 dark:bg-[#ff7a18]/12 blur-[110px]" />

      <div className="relative z-10">
        <Navigation theme={theme} toggleTheme={toggleTheme} />
        <main className="mx-auto max-w-6xl space-y-6 px-4 pt-24 pb-12 sm:px-6">
          <Hero hasAnimated={hasAnimated} />
          <About hasAnimated={hasAnimated} />
          <Projects hasAnimated={hasAnimated} />
          <Skills hasAnimated={hasAnimated} />
          <Contact hasAnimated={hasAnimated} />
        </main>
        <Footer />
        <ScrollToTop showScrollTop={showScrollTop} />
      </div>
    </div>
  );
};

export default App;
