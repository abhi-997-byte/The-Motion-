import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Film, Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import BrandLogos from "./components/BrandLogos";
import Portfolio from "./components/Portfolio";
import Timeline from "./components/Timeline";
import AICreativeDirector from "./components/AICreativeDirector";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Premium loading screen effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Intersection observer to track which section is currently on screen
  useEffect(() => {
    const sections = ["home", "about", "services", "brands", "portfolio", "experience", "ai-director", "pricing", "blog", "contact"];
    const observers = sections.map((secId) => {
      const el = document.getElementById(secId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(secId);
          }
        },
        { threshold: 0.25 }
      );

      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [loading]);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Navbar gap
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans antialiased selection:bg-gold selection:text-black">
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Cinematic Intro Loading Sequence */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center"
          >
            {/* Cinematic background particles for loader */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />

            <div className="relative flex flex-col items-center">
              {/* Spinning Logo Ring */}
              <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-gold/10 bg-gold/5 ripple-effect" />
                <div className="absolute inset-0 rounded-full border border-gold/30 bg-gold/5 ripple-effect" style={{ animationDelay: "0.5s" }} />
                
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-t-gold border-r-transparent border-b-transparent border-l-transparent stroke-gold"
                  style={{ borderWidth: "2px" }}
                />

                <div className="absolute w-16 h-16 rounded-full bg-dark-charcoal border border-gold/20 flex items-center justify-center">
                  <Film className="w-6 h-6 text-gold animate-pulse" />
                </div>
              </div>

              {/* Title Fades */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center"
              >
                <h2 className="font-display font-black text-2xl tracking-[0.25em] text-white uppercase leading-none">
                  THE MOTION
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <Sparkles className="w-3 h-3 text-gold" />
                  <span className="text-[9px] text-gray-400 font-mono tracking-[0.3em] uppercase">
                    Chandra Sekhar Sahoo
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          /* Main Agency Web Application */
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col overflow-x-hidden"
          >
            {/* Header / Sticky Glass Navbar */}
            <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

            {/* Landing Hero Section */}
            <Hero onNavigate={handleNavigate} />

            {/* About Founder & Agency Section */}
            <About />

            {/* Technical Skills Section */}
            <Skills />

            {/* Creative Services Section */}
            <Services />

            {/* Brand Logo Showcase Section */}
            <BrandLogos />

            {/* Cinematic Portfolio Masonry Grid */}
            <Portfolio />

            {/* Career Milestones Experience Timeline */}
            <Timeline />

            {/* AI Creative Director Interactive Workshop */}
            <AICreativeDirector />

            {/* Client Testimonials */}
            <Testimonials />

            {/* Pricing Packages */}
            <Pricing />

            {/* Contact Inquiry Forms */}
            <Contact />

            {/* Premium Logo Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
