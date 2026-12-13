import { useState } from "react";
import { motion } from "motion/react";
import { Film } from "lucide-react";

interface Skill {
  name: string;
  level: number; // percentage 1-100
  desc: string;
}

interface SkillCategory {
  id: string;
  label: string;
  icon: any;
  skills: Skill[];
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("editing");

  const skillCategories: SkillCategory[] = [
    {
      id: "editing",
      label: "Post-Production",
      icon: Film,
      skills: [
        { name: "Video Editing", level: 98, desc: "Elite storytelling and technical assembly" },
        { name: "Adobe Premiere Pro", level: 95, desc: "Industry-standard fluid editing workflow" },
        { name: "After Effects", level: 90, desc: "Bespoke motion templates and 3D camera tracker" },
        { name: "DaVinci Resolve", level: 50, desc: "Professional high-fidelity color nodes" },
        { name: "Color Grading", level: 88, desc: "Cinematic lut building and exposure mapping" },
        { name: "Sound Design", level: 85, desc: "Ambient noise beds, riser timing, and sound sweeps" },
        { name: "Photoshop", level: 30, desc: "Thumbnail visual edits and masking assets" },
        { name: "Illustrator", level: 20, desc: "Vector graphics design and SVG asset building" }
      ]
    },
    {
      id: "formats",
      label: "Format Mastery",
      icon: Film,
      skills: [
        { name: "YouTube Editing", level: 95, desc: "A/B retention engineering, pacing hooks" },
        { name: "Reels Editing", level: 94, desc: "Snappy, high-frequency jump cuts, caption tracks" },
        { name: "Short-form Content", level: 92, desc: "Visual hooks and sound effects within 3 seconds" },
        { name: "Long-form Content", level: 90, desc: "Documentaries, structured courses, and vlogs" },
        { name: "Motion Graphics", level: 88, desc: "Custom kinetic typography and visual helpers" }
      ]
    }
  ];

  const currentCategory = skillCategories.find((cat) => cat.id === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="relative py-24 bg-black text-white overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[40%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Craftsmanship & Artistry
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Technical <span className="gold-text-gradient bg-clip-text text-transparent">Skill Set</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            The cross-section of premium digital art, cinematic storytelling values, and elite post-production mastery.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div id="skills-tabs" className="flex flex-wrap justify-center gap-4 mb-16">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                id={`skill-tab-${cat.id}`}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-6 py-3.5 rounded border transition-all duration-300 tracking-wider text-xs uppercase font-accent font-bold ${
                  isSelected
                    ? "bg-gold text-black border-gold shadow-gold"
                    : "bg-dark-charcoal text-gray-400 border-white/5 hover:border-gold/30 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div id="skills-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentCategory.skills.map((skill, idx) => {
            // Calculate circle coordinates
            const radius = 35;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (skill.level / 100) * circumference;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative rounded-xl bg-dark-charcoal border border-white/5 p-6 flex flex-col justify-between hover:border-gold/35 group gold-glow-hover"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display font-bold text-base text-white group-hover:text-gold transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-[11px] text-gray-400 font-sans mt-1 line-clamp-2 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>

                  {/* Circular Arc Loader */}
                  <div className="relative w-18 h-18 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Track */}
                      <circle
                        cx="36"
                        cy="36"
                        r={radius}
                        className="stroke-black fill-none"
                        strokeWidth="4"
                      />
                      {/* Active Arc Progress */}
                      <motion.circle
                        cx="36"
                        cy="36"
                        r={radius}
                        className="stroke-gold fill-none"
                        strokeWidth="4"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </svg>
                    {/* Level Text */}
                    <span className="absolute font-mono text-[11px] font-bold text-white">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                {/* Progress bar line fallback for additional visual feedback */}
                <div className="w-full h-[3px] bg-black rounded-full overflow-hidden mt-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold to-gold-light"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.1 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
