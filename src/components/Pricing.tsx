import { motion } from "motion/react";
import { Check, HelpCircle, Star, Zap } from "lucide-react";
import { PricingPlan } from "../types";

export default function Pricing() {
  const plans: PricingPlan[] = [
    {
      id: "basic",
      name: "Basic Edit",
      price: "",
      period: "",
      description: "Best for standard social clips, Instagram Reels, and simple shorts.",
      tagline: "Standard Clips & Reels",
      features: [
        "1080p Full HD output delivery",
        "High-frequency snappy cuts & pacing",
        "Basic lower third titles & subtitles",
        "Clean sound-sync transitions",
        "Color correction & balancing",
        "2 rounds of technical revision",
        "3-5 days delivery timeline"
      ],
      isPremium: false
    },
    {
      id: "professional",
      name: "Professional Edit",
      price: "",
      period: "",
      description: "Optimized for creators wanting to dominate retention and explode CTR.",
      tagline: "The Creator Essential",
      features: [
        "4K Ultra HD output delivery",
        "Retention mapping & timeline analysis",
        "Custom kinetic graphics & logo overlays",
        "Advanced color node grading in DaVinci",
        "High-fidelity sound design beds",
        "4 rounds of complete revision",
        "48h fast draft turnaround",
        "1 Free high-CTR thumbnail design"
      ],
      isPremium: false
    },
    {
      id: "premium",
      name: "Premium Edit",
      price: "",
      period: "",
      description: "Elite commercial campaigns, travel films, and long documentary edits.",
      tagline: "The Hollywood Agency Grade",
      features: [
        "Full 4K ProRes cinematic rendering",
        "Custom 3D After Effects composition trackings",
        "DaVinci Resolve dual-node lookup curves",
        "Atmospheric spatial soundscapes & SFX",
        "AI-assisted generative vector visual extensions",
        "Unlimited revisions & edits",
        "Priority 24h rendering & delivery",
        "Direct Slack channel to Mr. Chandra (CEO)"
      ],
      isPremium: true
    }
  ];

  return (
    <section id="pricing" className="relative py-24 bg-dark-charcoal text-white overflow-hidden border-t border-b border-gold/10">
      {/* Background spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Flexible packages
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Transparent <span className="gold-text-gradient bg-clip-text text-transparent">Pricing Plans</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            Select a post-production package tailored to your content schedule. Custom ongoing retainer pricing available on inquiry.
          </p>
        </div>

        {/* Pricing Cards Grid with 3D perspective */}
        <div id="pricing-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch perspective-[1200px]">
          {plans.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative group flex flex-col h-full ${p.isPremium ? "lg:-translate-y-4" : ""}`}
            >
              {/* 3D Dark Bevel Base Shadow */}
              <div className={`absolute inset-0 rounded-2xl translate-y-[8px] translate-x-[3px] blur-[2px] transition-all duration-300 ${
                p.isPremium 
                  ? "bg-gold/25 group-hover:translate-y-[12px] group-hover:translate-x-[5px] group-hover:bg-gold/35" 
                  : "bg-white/5 group-hover:translate-y-[12px] group-hover:translate-x-[5px] group-hover:bg-gold/15"
              }`} />

              {/* Main 3D Floating Face with inner glass bevel */}
              <div className={`relative flex flex-col justify-between h-full rounded-2xl p-8 transform hover:-translate-y-2 hover:-translate-x-1 active:translate-y-0 active:translate-x-0 transition-all duration-500 ease-out overflow-hidden shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),_0_15px_35px_rgba(0,0,0,0.9)] cursor-pointer flex-grow ${
                p.isPremium
                  ? "bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 border-t border-l border-gold/40 border-b border-r border-black/95 shadow-[0_0_20px_rgba(212,175,55,0.15)] group-hover:border-gold"
                  : "bg-gradient-to-br from-neutral-950 via-neutral-900/80 to-neutral-950/90 border-t border-l border-white/10 border-b border-r border-black/95 group-hover:border-gold/40"
              }`}>
                {/* Glossy light sweep overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent rotate-45 translate-y-full group-hover:translate-y-[-180%] transition-transform duration-1000 pointer-events-none" />

                {/* Premium Top glow accents and popular badge */}
                {p.isPremium && (
                  <>
                    <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-gold via-gold-light to-gold" />
                    <div className="absolute top-4 right-4 bg-gold text-black text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded flex items-center gap-1 z-20">
                      <Star className="w-3 h-3 fill-black text-black" />
                      RECOMMENDED
                    </div>
                  </>
                )}

                {/* Package Header */}
                <div className="border-b border-white/5 pb-6">
                  <span className="text-[10px] font-mono tracking-widest text-gold uppercase block mb-1">
                    //{p.tagline}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white">
                    {p.name}
                  </h3>
                  
                  <p className="font-sans font-light text-xs text-gray-400 leading-relaxed mt-4">
                    {p.description}
                  </p>
                </div>

                {/* Feature List */}
                <div className="py-6 space-y-3.5 flex-grow">
                  {p.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs font-sans text-gray-300">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${p.isPremium ? "text-gold" : "text-gold/60"}`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action trigger button */}
                <div className="pt-6 border-t border-white/5">
                  <button
                    onClick={() => {
                      const contactSection = document.getElementById("contact");
                      if (contactSection) {
                        contactSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`w-full py-3.5 rounded text-xs tracking-widest font-accent font-bold uppercase transition-all duration-300 ${
                      p.isPremium
                        ? "bg-gold text-black hover:bg-white"
                        : "bg-dark-charcoal text-gray-300 border border-white/5 hover:border-gold/30 hover:text-white"
                    }`}
                  >
                    Acquire Package
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
