import { Film, ArrowUp, Mail, MessageSquare, Twitter, Instagram, Linkedin, Facebook } from "lucide-react";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white py-16 border-t border-white/5 overflow-hidden">
      {/* Light subtle glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[-10%] right-[30%] w-[250px] h-[250px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-start">
          
          {/* Logo & Description */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/40 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/d/104ScXDevP40QHDku46Tm0uaZ5a_fhbBA" 
                  alt="The Motion Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-wider text-white">
                  THE MOTION
                </span>
                <span className="text-[9px] text-gray-500 font-mono tracking-[0.25em] uppercase leading-none">
                  Editing Agency • ESTD. 2023
                </span>
              </div>
            </div>
            
            <p className="font-sans font-light text-xs text-gray-400 max-w-sm leading-relaxed">
              We translate raw footage into beautiful, highly structured cinematic stories. Established in 2023 and spearheaded by Founder Mr. Chandra Sekhar Sahoo with 5+ years of master post-production experience.
            </p>
          </div>

          {/* Core Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs text-gold uppercase tracking-widest">// Quick Links</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li>
                <a href="#about" className="hover:text-gold transition-colors">About Founder</a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-gold transition-colors">Cinematic Portfolio</a>
              </li>
              <li>
                <a href="#ai-director" className="hover:text-gold transition-colors">AI Creative Director</a>
              </li>
            </ul>
          </div>

          {/* Social Channels Link Grid */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs text-gold uppercase tracking-widest">// Connect Channels</h4>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://wa.me/919692371186"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-charcoal border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Chandramotion"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-charcoal border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                title="X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/the_mo.tion?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-charcoal border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1LUPggmgn1/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-charcoal border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/chandra-motion-950617395?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-dark-charcoal border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs font-mono text-gray-500">
          <div>
            <span>© {currentYear} THE MOTION Agency. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Created by</span>
            <span className="text-gold font-bold font-accent uppercase tracking-wider">Mr. Chandra Sekhar Sahoo</span>
          </div>

          {/* Scroll back up Button */}
          <button
            onClick={handleScrollTop}
            className="group px-4 py-2 rounded bg-dark-charcoal border border-white/10 text-[10px] text-gray-400 hover:text-gold hover:border-gold/30 flex items-center gap-1.5 transition-all"
            title="Back to Top"
          >
            <span>TOP OF SCENE</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
