import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Play, Palette, Clock, Layers, Music, Send, CheckCircle, RefreshCw } from "lucide-react";
import { DirectorPitchResponse, ShotIdea } from "../types";

export default function AICreativeDirector() {
  const [genre, setGenre] = useState("Commercial Ad");
  const [description, setDescription] = useState("");
  const [visualTone, setVisualTone] = useState("Moody Cinematic");
  const [soundStyle, setSoundStyle] = useState("Deep Heavy Sub Bass & Whooshes");
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DirectorPitchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const genres = [
    "Commercial Ad",
    "YouTube Hook",
    "Cinematic Travel Vlog",
    "Luxury Brand Spot",
    "Short Film",
    "Instagram Reel Montage"
  ];

  const tones = [
    "Moody Cinematic",
    "Vibrant Colorful",
    "Minimalist Clean",
    "Cyberpunk Neon",
    "Soft Romantic",
    "Retro Film Look"
  ];

  const sounds = [
    "Deep Heavy Sub Bass & Whooshes",
    "Orchestral Dramatic",
    "Acoustic Peaceful",
    "Synthwave Upbeat",
    "Quiet Macro ASMR Cuts"
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError("Please describe your project idea first!");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/concept-pitch", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          genre,
          projectDescription: description,
          visualTone,
          soundStyle,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with our AI Director server.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during rendering.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setDescription("");
  };

  return (
    <section id="ai-director" className="relative py-24 bg-black text-white overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.85)_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Creative Labs & AI Automation
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            AI <span className="gold-text-gradient bg-clip-text text-transparent">Creative Director</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            Co-founded by an AI Enthusiast, Mr. Chandra Sekhar Sahoo merges advanced LLM algorithms with five years of post-production mastery. Enter your idea below to receive a bespoke, structured concept pitch instantly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="ai-director-workspace">
          {/* Left Panel: Request Parameters Input */}
          <div className="lg:col-span-5 bg-dark-charcoal rounded-2xl border border-white/5 p-6 sm:p-8" id="ai-director-input-panel">
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold animate-pulse" />
              Project Parameters
            </h3>

            <form onSubmit={handleGenerate} className="space-y-6">
              {/* Genre Selector */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Project Genre</label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  {genres.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              {/* Project Description */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Project Core Concept</label>
                <textarea
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g., A luxury watch commercial highlighting ticking gears in slow-mo on a dark background with golden light leaks."
                  className="w-full h-32 bg-black border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors font-sans resize-none"
                />
              </div>

              {/* Tone Selection */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Desired Visual Grade Tone</label>
                <select
                  value={visualTone}
                  onChange={(e) => setVisualTone(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  {tones.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Sound Selection */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Audio Design Profile</label>
                <select
                  value={soundStyle}
                  onChange={(e) => setSoundStyle(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  {sounds.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Error label */}
              {error && (
                <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 text-xs rounded font-sans">
                  {error}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full group py-4 rounded text-xs tracking-widest uppercase font-accent font-bold text-black bg-gold border border-gold hover:bg-black hover:text-gold transition-all duration-500 hover:shadow-gold disabled:opacity-50 disabled:pointer-events-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    RENDERING CINEMATIC STORYBOARD...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    GENERATE CUSTOM BOARD
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Right Panel: Output Storyboard Results */}
          <div className="lg:col-span-7 bg-dark-charcoal/40 rounded-2xl border border-white/5 p-6 sm:p-8 min-h-[480px] flex flex-col justify-between relative" id="ai-director-output-panel">
            {/* Elegant Background Visual lines */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10" />

            <AnimatePresence mode="wait">
              {loading ? (
                /* Glowing Render Loading Animation */
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center space-y-6 flex-grow"
                >
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border border-gold/15 bg-gold/5 ripple-effect" />
                    <div className="absolute inset-0 rounded-full border border-gold/40 bg-gold/10 ripple-effect" style={{ animationDelay: "0.8s" }} />
                    <div className="absolute w-12 h-12 rounded-full border border-gold/60 top-2 left-2 flex items-center justify-center bg-black">
                      <Sparkles className="w-5 h-5 text-gold animate-spin-slow" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gold tracking-widest uppercase">Orchestrating Treatment...</h4>
                    <p className="text-[10px] text-gray-500 font-mono mt-1 tracking-wider uppercase">Running @google/genai Model 'gemini-3.5-flash'</p>
                  </div>
                  <div className="w-48 h-[2px] bg-black rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gold"
                      animate={{ x: [-192, 192] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </motion.div>
              ) : result ? (
                /* Completed Results Render */
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 flex-grow"
                >
                  {/* Title & Concept summary */}
                  <div className="flex justify-between items-start flex-wrap gap-4 border-b border-white/5 pb-6">
                    <div>
                      <span className="text-[9px] font-mono text-gold tracking-widest uppercase block mb-1">
                        // Post-Production Script Treatment
                      </span>
                      <h4 className="font-display font-black text-2xl text-white tracking-tight">
                        {result.title}
                      </h4>
                      <p className="font-sans font-light text-xs text-gray-400 mt-2 leading-relaxed">
                        {result.conceptSummary}
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-3 py-1.5 rounded bg-black/40 border border-white/5 text-[9px] font-mono tracking-widest uppercase text-gray-400 hover:text-gold hover:border-gold transition-colors flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Generate New
                    </button>
                  </div>

                  {/* Palette and advice metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Color Palette */}
                    <div className="space-y-2">
                      <h5 className="font-mono text-[10px] text-gold uppercase tracking-widest flex items-center gap-1.5">
                        <Palette className="w-3.5 h-3.5" />
                        Cinematic Color Palette
                      </h5>
                      <div className="flex items-center gap-3">
                        {result.colorPalette.map((hex, index) => (
                          <div key={index} className="flex flex-col items-center gap-1">
                            <div
                              className="w-10 h-10 rounded-lg border border-white/10 shadow-md"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="font-mono text-[9px] text-gray-400 uppercase">{hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical Specs */}
                    <div className="space-y-1 font-mono text-[10px] text-gray-400">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>SUGGESTED PACING:</span>
                        <span className="text-white">{genre.includes("Reel") ? "RAPID / RETENTION" : "CINEMATIC / STEADY"}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span>ESTIMATED POST EFFORT:</span>
                        <span className="text-gold font-bold">{result.estimatedEffortDays} {result.estimatedEffortDays === 1 ? "EDITING DAY" : "EDITING DAYS"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Style Notes */}
                  <div className="bg-black/30 border border-white/5 p-4 rounded-xl space-y-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">Color Grading & Visual treatment</span>
                    <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                      {result.visualStyleNotes}
                    </p>
                  </div>

                  {/* Timeline table */}
                  <div className="space-y-3">
                    <h5 className="font-mono text-[10px] text-gold uppercase tracking-widest flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Timeline Draft (Shot-By-Shot Sequence)
                    </h5>

                    <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                      {result.timelineDraft.map((shot: ShotIdea, index: number) => (
                        <div key={index} className="p-4 rounded-lg bg-black/60 border border-white/5 text-xs space-y-2 relative group hover:border-gold/30 transition-colors">
                          <div className="flex justify-between items-center flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-gold/10 text-gold border border-gold/20">
                                {shot.timestamp}
                              </span>
                              <span className="font-display font-bold text-white tracking-wide">
                                {shot.shotType}
                              </span>
                            </div>
                            <span className="font-mono text-[9px] text-gray-400">
                              Transition: {shot.transitionEffect}
                            </span>
                          </div>
                          <p className="font-sans font-light text-gray-300 leading-relaxed text-[11px]">
                            <strong className="text-gold">Visuals:</strong> {shot.visuals}
                          </p>
                          <p className="font-sans font-light text-gray-400 text-[11px] leading-relaxed">
                            <strong className="text-gray-500">Audio/SFX:</strong> {shot.audioEffects}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Post-Production Tools Advice */}
                  <div className="border-t border-white/5 pt-6 space-y-2">
                    <h5 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                      Technical Post-Production Strategy
                    </h5>
                    <p className="font-sans font-light text-xs text-gray-400 leading-relaxed">
                      {result.postProductionAdvice}
                    </p>
                  </div>

                  {/* Interactive Trigger to scroll down to contact */}
                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => {
                        const contactSec = document.getElementById("contact");
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="px-6 py-3 rounded bg-gold text-black hover:bg-white transition-colors text-xs font-accent font-bold uppercase tracking-widest shadow-gold hover:scale-105 transition-transform"
                    >
                      Book Us to Edit This Board
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Landing Default Frame */
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center space-y-6 flex-grow"
                >
                  <div className="w-14 h-14 rounded-xl bg-gold/5 border border-gold/15 flex items-center justify-center animate-bounce">
                    <Sparkles className="w-6 h-6 text-gold" />
                  </div>
                  <div className="space-y-2 max-w-sm">
                    <h4 className="font-display font-bold text-base text-white uppercase tracking-wide">Awaiting Creative Input</h4>
                    <p className="font-sans font-light text-xs text-gray-400 leading-relaxed">
                      Configure your project genre, specify a vision description in the left-hand panel, and click generate to initiate our rendering server.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
