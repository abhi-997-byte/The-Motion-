import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Marcus Holloway",
      role: "",
      company: "",
      rating: 5,
      review: "Working with Chandra Sekhar Sahoo changed the trajectory of our channel. Our audience retention climbed by a massive 22% in just two weeks! The motion graphics are incredibly sleek, and his timing with sound design is flawless.",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "2",
      name: "Sarah Lin",
      role: "",
      company: "",
      rating: 5,
      review: "The Motion created a series of 30-second vertical ads for our Instagram campaign, and the results were spectacular. The pacing, cinematic color grading, and attention to detail made our products look premium. They are absolute visual masters.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "3",
      name: "Rohan Das",
      role: "",
      company: "",
      rating: 5,
      review: "Chandra is not just an editor; he is a co-storyteller. He took complex, hours-long interview tapes and spliced them into a beautiful, cohesive narrative short film. His mastery of DaVinci Resolve color grading is unparalleled.",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "4",
      name: "Elena Rostova",
      role: "",
      company: "",
      rating: 5,
      review: "Absolutely outstanding work! The communication was quick, and the edits were extremely snappy and professional. Our CTR and viewer retention have never been higher.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "5",
      name: "David Kim",
      role: "",
      company: "",
      rating: 5,
      review: "Exceptional pacing and sound design. Chandra has a unique ability to find the perfect rhythm of the footage, turning a simple video into an engaging experience.",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "6",
      name: "Aisha Patel",
      role: "",
      company: "",
      rating: 5,
      review: "Chandra delivered high-end promotional videos that perfectly aligned with our branding. Fast turnaround time and elite quality. Highly recommend working with him.",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "7",
      name: "Michael Chang",
      role: "",
      company: "",
      rating: 5,
      review: "Working together was a seamless experience. The visual polish and dynamic text styling he added were precisely what we were looking for. True craftsmanship!",
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 8000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-black text-white overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Endorsements
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Client <span className="gold-text-gradient bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            Read stories of how we partnered with global YouTube creators and luxury consumer brands to deliver high-retention cinematic edits.
          </p>
        </div>

        {/* Carousel Slide container */}
        <div className="relative rounded-2xl bg-dark-charcoal border border-white/5 p-8 sm:p-12 md:p-16 flex flex-col justify-between" id="testimonials-carousel">
          {/* Quote Floating Watermark */}
          <Quote className="absolute top-8 right-12 w-24 h-24 text-white/5 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Rating stars */}
              <div className="flex gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-sans font-light text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed italic">
                "{current.review}"
              </p>

              {/* Profile card */}
              <div className="flex items-center gap-4">
                <img
                  src={current.avatarUrl}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border border-gold/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-white">
                    {current.name}
                  </h4>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controllers */}
          <div className="flex items-center justify-between mt-12 border-t border-white/5 pt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? "bg-gold w-8" : "bg-white/10"
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
