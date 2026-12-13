import { motion } from "motion/react";
import { Award, Users, Calendar, Video, Globe, Sparkles } from "lucide-react";

const founderImage = "https://lh3.googleusercontent.com/d/1FxCMKoraZRURq1b8DejK5-3f85UHI5DC";

export default function About() {
  const stats = [
    {
      label: "Projects Completed",
      value: "120+",
      icon: Award,
      desc: "Cinematic, promos, and Ads"
    },
    {
      label: "Happy Clients",
      value: "50+",
      icon: Users,
      desc: "Brands, YouTubers & creators"
    },
    {
      label: "Years Experience",
      value: "5+",
      icon: Calendar,
      desc: "Professional video editing"
    },
    {
      label: "Videos Edited",
      value: "350+",
      icon: Video,
      desc: "Short & long-form content"
    },
    {
      label: "Countries Served",
      value: "15+",
      icon: Globe,
      desc: "Global design client base"
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-dark-charcoal text-white overflow-hidden border-t border-b border-gold/10">
      {/* Background glowing gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Interactive Image Framing */}
          <div className="lg:col-span-5 relative group" id="about-image-column">
            {/* Geometric glow border backgrounds */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold/30 to-transparent rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition-all duration-700" />
            
            <div className="relative rounded-2xl border border-gold/20 overflow-hidden bg-black gold-glow-hover p-2">
              <img
                src={founderImage}
                alt="Mr. Chandra Sekhar Sahoo"
                className="w-full h-auto aspect-[3/4] object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating watermark label */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-black/80 backdrop-blur-md border border-gold/20 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Chandra Sekhar Sahoo</h4>
                  <p className="text-[10px] text-gold font-mono tracking-widest uppercase">Founder & Creative Director</p>
                </div>
                <Sparkles className="w-4 h-4 text-gold animate-spin-slow" />
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Story Details */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="about-text-column">
            <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
              The Visionary Behind the Lens
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
              Hi, I'm Mr. Chandra Sekhar Sahoo<br />
              <span className="gold-text-gradient bg-clip-text text-transparent">Founder of The Motion</span>
            </h2>

            <div className="space-y-4 text-gray-300 font-sans font-light leading-relaxed text-base">
              <p>
                I am a passionate video editor and motion graphics designer with more than <strong className="text-gold font-normal">5 years of professional experience</strong>. Over the half-decade, I have focused on mastering tools like Adobe Premiere Pro, After Effects, and DaVinci Resolve to translate raw footage into compelling visual experiences.
              </p>
              <p>
                Whether it's craft-focused YouTube content, corporate reels, fast-paced commercial Ads, or custom AI-assisted design visuals, I believe every single frame has a distinct voice.
              </p>
              <p className="border-l-2 border-gold pl-4 py-2 italic text-gray-400 text-sm">
                "Our edits aren't just sequences of cuts. They are carefully orchestrated symphonies of rhythm, pacing, color grading, and meticulous sound design engineered to grab attention instantly and hold it to the very last frame."
              </p>
              <p>
                My ultimate mission is simple: to help ambitious creators, world-class brands, and innovative businesses produce visual media that looks world-class, scales effortlessly, and drives massive engagement.
              </p>
            </div>

            {/* Micro Call-to-Action Link */}
            <div className="mt-8 flex gap-4">
              <a 
                href="#services"
                className="text-xs font-mono tracking-[0.2em] text-gold uppercase hover:text-white flex items-center gap-1.5 transition-colors group"
              >
                Explore Services 
                <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Statistics Grid Below */}
        <div className="mt-24 pt-16 border-t border-white/5" id="about-statistics-grid">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative rounded-xl bg-black/40 border border-white/5 p-6 flex flex-col items-center text-center group gold-glow-hover hover:bg-black/80"
              >
                {/* Floating Glow Indicator */}
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-gold/10 group-hover:bg-gold transition-colors duration-500" />
                
                <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                  <stat.icon className="w-5 h-5 text-gold" />
                </div>
                
                <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tighter mb-1 select-none">
                  {stat.value}
                </h3>
                
                <p className="font-accent text-xs tracking-wider text-gold uppercase font-medium mb-1">
                  {stat.label}
                </p>
                
                <p className="text-[10px] text-gray-400 font-sans">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
