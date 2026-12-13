import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Tv, Cpu, Award, Zap, Code, ShieldCheck } from "lucide-react";

interface Milestone {
  year: string;
  role: string;
  company: string;
  description: string;
  icon: any;
  achievements: string[];
  toolsUsed: string[];
}

export default function Timeline() {
  const [selectedNode, setSelectedNode] = useState<number>(0);

  const milestones: Milestone[] = [
    {
      year: "2023 - Present",
      role: "Creative Agency Founder",
      company: "The Motion Video Editing Agency",
      description: "Established in 2023, the full-scale agency specializes in premium post-production, motion template design, and AI-assisted content pipelines. Directing a lean team to deliver world-class deliverables for YouTube stars and luxury brands globally.",
      icon: Award,
      achievements: [
        "Scaled agency portfolio to 120+ successful project completions",
        "Pioneered DaVinci Resolve color-grading workflows inside client teams",
        "Engineered retention-based script-to-cut systems for top channels"
      ],
      toolsUsed: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Generative AI"]
    },
    {
      year: "2023 - 2024",
      role: "AI Post-Production Designer",
      company: "The Motion Creative Labs",
      description: "Merged classical cinematic editing with modern generative tools. Spearheaded workflows utilizing automated masking, voice cloning overlays, background vector extensions, and custom generative visual particles.",
      icon: Cpu,
      achievements: [
        "Designed and published high-quality AI video assets with Stable Diffusion",
        "Automated repetitive mask tracing, reducing render-cycles by 40%",
        "Formulated the AI Director Storyboard Concept assistant model"
      ],
      toolsUsed: ["Python", "Anaconda", "Generative AI", "After Effects"]
    },
    {
      year: "2022 - 2023",
      role: "Freelance Creative Lead & Video Producer",
      company: "Global Digital Marketplaces",
      description: "Partnered directly with international YouTube creators, travel vloggers, and agency teams to edit and produce high-traffic promotional videos to showcase their work.",
      icon: Tv,
      achievements: [
        "Consulted and produced high-converting video concepts for 20+ prominent editors",
        "Hand-edited 150+ high-retention short-form clips (Reels, TikToks)",
        "Grew local client trust, maintaining a perfect 5-star rating profile"
      ],
      toolsUsed: ["Creative Video Producer", "Premiere Pro", "Photoshop", "After Effects"]
    },
    {
      year: "2021 - 2022",
      role: "Junior Video Editor & Graphics Artist",
      company: "Local Media Production House",
      description: "Acquired deep technical mastery of keyframe animation, cinematic pacing, narrative assembly, and high-tempo sound design. Worked alongside directors on wedding films and local commercial campaigns.",
      icon: Tv,
      achievements: [
        "Mastered multi-cam audio sync and classical dialogue editing",
        "Built 50+ reusable motion graphic title cards for public templates",
        "Perfected speed ramping and fluid transition timing"
      ],
      toolsUsed: ["Premiere Pro", "After Effects", "Photoshop", "Sound Design"]
    }
  ];

  return (
    <section id="experience" className="relative py-24 bg-dark-charcoal text-white overflow-hidden border-t border-b border-gold/10">
      {/* Background spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[30%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            The Timeline of Excellence
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Professional <span className="gold-text-gradient bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            More than 5 years of intense video editing experience, growing from local production projects to establishing the elite agency "The Motion."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="timeline-layout">
          {/* Left Column: Interactive Timeline List */}
          <div className="lg:col-span-5 space-y-4" id="timeline-nodes-list">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isSelected = selectedNode === idx;
              return (
                <div
                  key={idx}
                  id={`timeline-node-${idx}`}
                  onClick={() => setSelectedNode(idx)}
                  className={`p-6 rounded-xl border transition-all duration-500 cursor-pointer flex gap-4 items-center group relative overflow-hidden ${
                    isSelected
                      ? "bg-black border-gold shadow-gold"
                      : "bg-black/30 border-white/5 hover:border-gold/30 hover:bg-black/50"
                  }`}
                >
                  {/* Selected Bar Indicator */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gold" />
                  )}

                  {/* Icon Frame */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isSelected
                      ? "bg-gold text-black"
                      : "bg-gold/10 text-gold group-hover:scale-110"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-gold uppercase block mb-1">
                      {milestone.year}
                    </span>
                    <h3 className="font-display font-bold text-sm text-white group-hover:text-gold transition-colors leading-tight">
                      {milestone.role}
                    </h3>
                    <p className="text-xs text-gray-400 font-sans mt-0.5">
                      {milestone.company}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Node View */}
          <div className="lg:col-span-7 bg-black rounded-2xl border border-white/5 p-8 lg:p-12 relative overflow-hidden" id="timeline-node-details">
            {/* Visual ambient indicator */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold/5 blur-3xl rounded-full" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-mono text-gold tracking-widest uppercase block mb-1">
                    //{milestones[selectedNode].year} Detailed Milestone
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    {milestones[selectedNode].role}
                  </h3>
                  <p className="text-sm text-gold font-accent mt-1 uppercase tracking-wider font-medium">
                    {milestones[selectedNode].company}
                  </p>
                </div>

                <p className="font-sans font-light text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {milestones[selectedNode].description}
                </p>

                {/* Key Achievements */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs text-white uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    Key Deliverables & Impact:
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-400 font-sans">
                    {milestones[selectedNode].achievements.map((ach, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="text-gold font-bold mt-0.5">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools Applied */}
                <div className="pt-4 border-t border-white/5">
                  <h4 className="font-mono text-xs text-gray-400 uppercase tracking-widest mb-3">
                    Tech & Creative Stack Utilized:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {milestones[selectedNode].toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded bg-dark-charcoal text-[10px] font-mono tracking-wider text-gold border border-gold/15"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
