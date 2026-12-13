import { useState } from "react";
import { motion } from "motion/react";
import { Play, Sparkles, Send, Eye, X, Volume2, VolumeX } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [showShowreel, setShowShowreel] = useState(false);
  const [muted, setMuted] = useState(true);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white px-6 md:px-12 pt-24 pb-12"
    >
      {/* Background Animated Gradients & Subtle Golden Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Cinematic Golden Ambient Spotlights */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute top-[35%] left-[50%] -translate-x-1/2 w-[40%] h-[40%] rounded-full bg-gold/5 blur-[150px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Floating Animated Particles (pure CSS & Framer Motion for premium stability) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold/25"
            style={{
              width: Math.random() * 5 + 2,
              height: Math.random() * 5 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.1, 0.7, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative w-full max-w-7xl mx-auto z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Hero Content (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left">
          {/* Animated Gold Line Badge */}
          <motion.div
            id="hero-badge"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 inline-flex items-center gap-2"
          >
            <span className="h-[1px] w-8 bg-gold"></span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
              Premium Editing Agency
            </span>
          </motion.div>

          {/* Display Title: THE MOTION */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-black text-6xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.85] select-none mb-6 text-white"
          >
            THE<br/>MOTION<span className="text-gold">.</span>
          </motion.h1>

          {/* Mission Statement with custom left border */}
          <motion.p
            id="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-gray-300 font-sans font-light leading-relaxed mb-8 border-l-2 border-gold pl-6"
          >
            We transform raw ideas into cinematic stories that captivate audiences. Founded by <span className="text-white font-medium">Chandra Sekhar Sahoo</span>, our team delivers world-class post-production to help your content dominate.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            id="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button
              id="hero-btn-portfolio"
              onClick={() => onNavigate("portfolio")}
              className="px-8 py-4 bg-transparent border border-gold text-white text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-black transition-colors shadow-[0_0_15px_rgba(212,175,55,0.2)]"
            >
              View Portfolio
            </button>
            <button
              id="hero-btn-hire"
              onClick={() => onNavigate("contact")}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-colors"
            >
              Hire Agency
            </button>
          </motion.div>
        </div>

        {/* Right Visual / Bento Grid (7 Columns) */}
        <div className="lg:col-span-7 relative flex flex-col w-full">
          {/* Bento Grid Portfolio Preview */}
          <div className="grid grid-cols-2 grid-rows-3 gap-4 w-full h-[450px]">
            
            {/* Box 1 (row-span-2) - Luxury Brand Film with Custom Play Overlay */}
            <div 
              onClick={() => setShowShowreel(true)}
              className="row-span-2 bg-dark-charcoal rounded-lg border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800" 
                alt="Luxury Brand Film" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-4 left-4 z-10">
                <p className="text-[10px] text-gold uppercase tracking-widest">Commercial</p>
                <h3 className="text-base sm:text-lg font-bold text-white">Luxury Brand Film</h3>
              </div>
              
              {/* Play Button Overlay Decor */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-black/40 border border-gold flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-gold border-b-[8px] border-b-transparent ml-1"></div>
              </div>
            </div>

            {/* Box 2 - Dynamic VFX Reel */}
            <div className="bg-dark-charcoal rounded-lg border border-white/5 p-6 flex flex-col justify-end relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600" 
                alt="VFX Reel" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
              />
              <p className="text-[10px] text-gray-400 uppercase mb-1 font-mono tracking-widest relative z-10">Motion Graphics</p>
              <h3 className="text-sm sm:text-base font-bold text-white relative z-10">Dynamic VFX Reel</h3>
            </div>

            {/* Box 3 - Story-Driven Vlog */}
            <div className="bg-dark-charcoal rounded-lg border border-white/5 p-6 flex flex-col justify-end relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600" 
                alt="Travel Vlog" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
              />
              <p className="text-[10px] text-gray-400 uppercase mb-1 font-mono tracking-widest relative z-10">YouTube</p>
              <h3 className="text-sm sm:text-base font-bold text-white relative z-10">Story-Driven Vlog</h3>
            </div>

            {/* Box 4 - Statistics split into three separate highly professional 3D boxes inside Bento Grid */}
            <div className="col-span-2 grid grid-cols-3 gap-4 w-full h-full perspective-[800px]">
              
              {/* Item 1 - 120+ Projects Completed */}
              <div className="relative group cursor-pointer h-full">
                {/* 3D Dark Bevel Base Shadow */}
                <div className="absolute inset-0 bg-gold/15 rounded-lg translate-y-[5px] translate-x-[2px] blur-[1px] group-hover:translate-y-[8px] group-hover:translate-x-[4px] group-hover:bg-gold/25 transition-all duration-300" />
                
                {/* Main 3D Floating Face with inner glass bevel */}
                <div className="relative h-full bg-gradient-to-br from-neutral-900 to-black border-t border-l border-white/15 border-b border-r border-black/90 rounded-lg flex flex-col items-center justify-center p-3 sm:p-4 text-center transform hover:-translate-y-1.5 hover:-translate-x-0.5 active:translate-y-0 active:translate-x-0 transition-all duration-300 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),_0_8px_20px_rgba(0,0,0,0.85)] group-hover:border-gold/45">
                  {/* Glossy light sweep overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent rotate-45 translate-y-full group-hover:translate-y-[-180%] transition-transform duration-1000 pointer-events-none" />
                  
                  {/* Ambient internal light source */}
                  <div className="absolute w-12 h-12 rounded-full bg-gold/10 blur-xl top-1/4 group-hover:bg-gold/20 transition-colors" />
                  
                  <span className="relative text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gold to-yellow-600 font-display tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300">
                    120+
                  </span>
                  <span className="relative text-gray-400 text-[8px] sm:text-[9px] uppercase font-bold tracking-widest mt-1 font-sans group-hover:text-white transition-colors duration-300 leading-tight">
                    Projects Completed
                  </span>
                </div>
              </div>

              {/* Item 2 - 50+ Happy Clients */}
              <div className="relative group cursor-pointer h-full">
                {/* 3D Dark Bevel Base Shadow */}
                <div className="absolute inset-0 bg-gold/15 rounded-lg translate-y-[5px] translate-x-[2px] blur-[1px] group-hover:translate-y-[8px] group-hover:translate-x-[4px] group-hover:bg-gold/25 transition-all duration-300" />
                
                {/* Main 3D Floating Face with inner glass bevel */}
                <div className="relative h-full bg-gradient-to-br from-neutral-900 to-black border-t border-l border-white/15 border-b border-r border-black/90 rounded-lg flex flex-col items-center justify-center p-3 sm:p-4 text-center transform hover:-translate-y-1.5 hover:-translate-x-0.5 active:translate-y-0 active:translate-x-0 transition-all duration-300 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),_0_8px_20px_rgba(0,0,0,0.85)] group-hover:border-gold/45">
                  {/* Glossy light sweep overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent rotate-45 translate-y-full group-hover:translate-y-[-180%] transition-transform duration-1000 pointer-events-none" />
                  
                  {/* Ambient internal light source */}
                  <div className="absolute w-12 h-12 rounded-full bg-gold/10 blur-xl top-1/4 group-hover:bg-gold/20 transition-colors" />
                  
                  <span className="relative text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gold to-yellow-600 font-display tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300">
                    50+
                  </span>
                  <span className="relative text-gray-400 text-[8px] sm:text-[9px] uppercase font-bold tracking-widest mt-1 font-sans group-hover:text-white transition-colors duration-300 leading-tight">
                    Happy Clients
                  </span>
                </div>
              </div>

              {/* Item 3 - 5+ Years Exp */}
              <div className="relative group cursor-pointer h-full">
                {/* 3D Dark Bevel Base Shadow */}
                <div className="absolute inset-0 bg-gold/15 rounded-lg translate-y-[5px] translate-x-[2px] blur-[1px] group-hover:translate-y-[8px] group-hover:translate-x-[4px] group-hover:bg-gold/25 transition-all duration-300" />
                
                {/* Main 3D Floating Face with inner glass bevel */}
                <div className="relative h-full bg-gradient-to-br from-neutral-900 to-black border-t border-l border-white/15 border-b border-r border-black/90 rounded-lg flex flex-col items-center justify-center p-3 sm:p-4 text-center transform hover:-translate-y-1.5 hover:-translate-x-0.5 active:translate-y-0 active:translate-x-0 transition-all duration-300 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),_0_8px_20px_rgba(0,0,0,0.85)] group-hover:border-gold/45">
                  {/* Glossy light sweep overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent rotate-45 translate-y-full group-hover:translate-y-[-180%] transition-transform duration-1000 pointer-events-none" />
                  
                  {/* Ambient internal light source */}
                  <div className="absolute w-12 h-12 rounded-full bg-gold/10 blur-xl top-1/4 group-hover:bg-gold/20 transition-colors" />
                  
                  <span className="relative text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gold to-yellow-600 font-display tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300">
                    5+
                  </span>
                  <span className="relative text-gray-400 text-[8px] sm:text-[9px] uppercase font-bold tracking-widest mt-1 font-sans group-hover:text-white transition-colors duration-300 leading-tight">
                    Years Exp
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Floating Experience Rotated Tag */}
          <div className="absolute -right-12 top-1/2 -rotate-90 origin-right hidden xl:flex items-center gap-4">
            <span className="text-[10px] tracking-[0.5em] text-white/30 uppercase">Cinematic Video Editor</span>
            <span className="text-[10px] tracking-[0.5em] text-gold uppercase font-semibold">Sahoo Portfolio 2026</span>
          </div>
        </div>

      </div>

      {/* Cinematic Grid Side Labels */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col gap-1 text-[10px] font-mono tracking-[0.2em] text-gray-500">
        <span>FPS: 60.00 // NATIVE</span>
        <span>LATENCY: ZERO MS</span>
      </div>
      <div className="absolute bottom-10 right-10 hidden xl:flex flex-col gap-1 text-[10px] font-mono tracking-[0.2em] text-gray-500 text-right">
        <span>EST: 2021 // INDIA</span>
        <span>MR. CHANDRA SEKHAR SAHOO</span>
      </div>

      {/* Showreel Cinematic Modal */}
      {showShowreel && (
        <div
          id="showreel-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md px-4"
        >
          <div className="absolute inset-0" onClick={() => setShowShowreel(false)} />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-4xl aspect-video rounded-xl bg-dark-charcoal border border-gold/30 overflow-hidden shadow-gold-strong z-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setShowShowreel(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/80 border border-gold/30 text-white hover:text-gold hover:border-gold transition-all duration-300 z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cinematic Video Showcase */}
            <div className="relative w-full h-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/8-ZcZXxtKwc?autoplay=1&mute=${muted ? 1 : 0}&controls=1&modestbranding=1`}
                title="Cinematic Editing Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              {/* Overlay Mute Controller */}
              <button
                onClick={() => setMuted(!muted)}
                className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded bg-black/70 border border-white/15 text-xs font-mono tracking-wider text-white hover:border-gold hover:text-gold transition-all duration-300"
              >
                {muted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-gold" />
                    <span>UNMUTE SHOWREEL</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-gold" />
                    <span>MUTE SHOWREEL</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
