import { useState, useEffect } from "react";
import { Film, Menu, X, Sparkles } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Collab", id: "brands" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Experience", id: "experience" },
    { label: "AI Director", id: "ai-director" },
    { label: "Pricing", id: "pricing" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-gold/15 py-4"
          : "bg-transparent py-6"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          id="nav-logo"
          onClick={() => handleClick("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/40 flex items-center justify-center overflow-hidden group-hover:border-gold-light group-hover:bg-gold/20 transition-all duration-300">
            <img 
              src="https://lh3.googleusercontent.com/d/104ScXDevP40QHDku46Tm0uaZ5a_fhbBA" 
              alt="The Motion Logo" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-wider text-white group-hover:text-gold transition-colors">
              THE MOTION
            </span>
            <span className="text-[10px] text-gray-400 font-mono tracking-[0.25em] uppercase leading-none">
              Editing Agency
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div id="desktop-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleClick(item.id)}
              className={`px-3 py-1.5 text-xs tracking-wider uppercase font-accent transition-all duration-300 rounded-md relative group ${
                activeSection === item.id
                  ? "text-gold font-medium"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="relative z-10 flex items-center gap-1">
                {item.id === "ai-director" && <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />}
                {item.label}
              </span>
              
              {/* Active Indicator Background */}
              {activeSection === item.id && (
                <div className="absolute inset-0 bg-gold/5 border border-gold/20 rounded-md" />
              )}
              {/* Hover Indicator Line */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-gold group-hover:w-1/2 transition-all duration-300" />
            </button>
          ))}
          
          <button
            id="nav-cta"
            onClick={() => handleClick("contact")}
            className="ml-4 px-4 py-2 text-xs tracking-wider uppercase font-accent font-bold text-black bg-gold rounded border border-gold hover:bg-black hover:text-gold transition-all duration-500 hover:shadow-gold"
          >
            Hire Agency
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-white hover:text-gold transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-dropdown"
          className="lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-gold/20 py-6 px-8 animate-fade-in"
        >
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleClick(item.id)}
                className={`py-2 text-left text-sm tracking-widest uppercase font-accent border-b border-white/5 flex items-center justify-between ${
                  activeSection === item.id ? "text-gold font-bold" : "text-gray-300"
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.id === "ai-director" && <Sparkles className="w-4 h-4 text-gold" />}
                  {item.label}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full bg-gold transition-transform duration-300 ${
                  activeSection === item.id ? "scale-100" : "scale-0"
                }`} />
              </button>
            ))}
            <button
              id="mobile-nav-cta"
              onClick={() => handleClick("contact")}
              className="mt-4 w-full py-3 text-sm tracking-wider uppercase font-accent font-bold text-center text-black bg-gold rounded border border-gold hover:bg-transparent hover:text-gold transition-all duration-300"
            >
              Hire Agency
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
