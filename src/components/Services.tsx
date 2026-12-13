import { motion } from "motion/react";
import { 
  Tv, Layers, Briefcase, Play, Instagram, Zap, Eye, Gamepad2, 
  Mic, Compass, Heart, Palette, Image, Code, Sparkles 
} from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: any;
  highlights: string[];
  category: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      title: "Professional YouTube Editing",
      description: "Retention-optimized editing that keeps viewers hooked. Perfect pacing, smart text hooks, and custom storytelling flows.",
      icon: Tv,
      highlights: ["Retention Mapping", "Interactive Callouts", "High-Energy Hooks"],
      category: "YouTube"
    },
    {
      title: "Motion Graphics",
      description: "Custom 2D/3D kinetic titles, custom overlay templates, and complex vector visual explanations that simplify complex ideas.",
      icon: Layers,
      highlights: ["Kinetic Typography", "Explainer Assets", "Intro & Outro Logos"],
      category: "Creative"
    },
    {
      title: "Corporate Videos",
      description: "Clean, authoritative, and polished edits for agency launches, business presentations, and internal training material.",
      icon: Briefcase,
      highlights: ["Subtle Typography", "Smooth Keyframes", "Clean Color Correction"],
      category: "Corporate"
    },
    {
      title: "Commercial Ads",
      description: "High-impact, fast-tempo promotional commercials optimized to generate clicks, leads, and brand authority.",
      icon: Play,
      highlights: ["Hook Optimization", "Visual Sound Sync", "Stunning Grades"],
      category: "Corporate"
    },
    {
      title: "Instagram Reels",
      description: "Addictive vertical content utilizing high-frequency cuts, colorful dynamic captions, and synced transition impacts.",
      icon: Instagram,
      highlights: ["Auto Subtitles", "Sound Trend Matching", "Fast Jumpcuts"],
      category: "Shorts"
    },
    {
      title: "Short-form Videos",
      description: "Engaging TikToks, YouTube Shorts, and Reels configured to expand organic reach and gain subscribers.",
      icon: Zap,
      highlights: ["Loop Optimization", "High Retention Rate", "Sound Effects Synced"],
      category: "Shorts"
    },
    {
      title: "Long-form Videos",
      description: "Highly engaging documentaries, courses, podcasts, and long storytelling vlogs maintaining high multi-hour retention.",
      icon: Eye,
      highlights: ["Multi-Cam Assembly", "B-Roll Insertion", "Chapter Marks Setup"],
      category: "YouTube"
    },
    {
      title: "Gaming Videos",
      description: "Fast-tempo funny gaming montages, synchronized memes, clean screen zoom effects, and sound bites.",
      icon: Gamepad2,
      highlights: ["Meme Soundboards", "3D Camera Tracking", "Dynamic Zoomings"],
      category: "Creative"
    },
    {
      title: "Podcast Editing",
      description: "Multi-camera switching, deep audio frequency tuning, vocal compression, and automated subtitle highlights clipping.",
      icon: Mic,
      highlights: ["Dual Audio Sync", "Background Cleanups", "Reels Highlights Clips"],
      category: "YouTube"
    },
    {
      title: "Travel Videos",
      description: "Cinematic, rhythmic travel montages utilizing complex transitions, speed ramping, and ambient color lookup nodes.",
      icon: Compass,
      highlights: ["Speed Ramps", "Sound Scapes Tuning", "Rich LUT Application"],
      category: "Creative"
    },
    {
      title: "Wedding Films",
      description: "Poetic, emotional color grading, romantic background string sync, and cohesive storyboards capturing precious moments.",
      icon: Heart,
      highlights: ["Vintage Color Grades", "Voiceover Overlays", "Staggered Speed Controls"],
      category: "Creative"
    },
    {
      title: "Color Grading",
      description: "Professional node-based color grading in DaVinci Resolve. Perfect skin tones, high-contrast darks, and custom lut creations.",
      icon: Palette,
      highlights: ["Node Grading", "Color Correction", "Luminance Balancing"],
      category: "Technical"
    },
    {
      title: "Thumbnail Design",
      description: "High CTR (Click-Through Rate) thumbnails utilizing vibrant color separations, high-contrast text, and custom visual graphics.",
      icon: Image,
      highlights: ["Subject Masking", "HDR Highlights", "Text Legibility Boosts"],
      category: "Creative"
    },
    {
      title: "Creative Video Producer",
      description: "Full-service visual production from concept, script supervision, filming guidelines, up to the final high-impact cinematic rendering.",
      icon: Play,
      highlights: ["Concept Development", "Visual Storyboarding", "Director Guidelines"],
      category: "Creative"
    },
    {
      title: "AI Content Creation",
      description: "Innovative workflows integrating generative video, deep sound synthesis, and automated prompt setups to scale volume.",
      icon: Sparkles,
      highlights: ["Diffusion Animation", "Voice Cloning", "Script Summarizations"],
      category: "Technical"
    }
  ];

  const categories = ["All", "YouTube", "Shorts", "Creative", "Corporate", "Technical"];

  return (
    <section id="services" className="relative py-24 bg-dark-charcoal text-white overflow-hidden border-t border-b border-gold/10">
      {/* Background aesthetics */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            What the agency delivers
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Elite <span className="gold-text-gradient bg-clip-text text-transparent">Creative Services</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            From high-tempo social clips to cinematic feature grading, we orchestrate post-production that elevates your voice to a world-class level.
          </p>
        </div>

        {/* Services Card Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative rounded-xl bg-black/40 border border-white/5 p-8 flex flex-col justify-between group gold-glow-hover hover:bg-black/80"
              >
                {/* Visual Category Label */}
                <div className="absolute top-6 right-8 text-[9px] font-mono tracking-widest text-gold/60 uppercase">
                  //{svc.category}
                </div>

                <div className="flex flex-col">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-lg text-white mb-3 group-hover:text-gold transition-colors">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans font-light text-xs text-gray-400 leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                {/* Highlights list */}
                <div className="border-t border-white/5 pt-4 flex flex-wrap gap-2">
                  {svc.highlights.map((hl) => (
                    <span 
                      key={hl} 
                      className="px-2.5 py-1 rounded bg-dark-charcoal text-[9px] font-mono tracking-wider text-gray-300 border border-white/5"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
