import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Phone, Mail, MapPin, CheckCircle, HelpCircle, Instagram, Linkedin, Twitter, MessageSquare, Facebook, Youtube } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState(1500);
  const [details, setDetails] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !details) return;

    setSending(true);

    const message = `Hello Mr. Chandra Sekhar Sahoo, I would like to make a project inquiry:

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone || "Not specified"}
*Budget:* ₹${budget.toLocaleString()}
*Details:* ${details}`;

    const encodedMessage = encodeURIComponent(message);
    const generatedUrl = `https://wa.me/919692371186?text=${encodedMessage}`;
    setWhatsappLink(generatedUrl);

    // Simulate luxury API form submission & redirect
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      
      // Attempt redirect/popup opening
      window.open(generatedUrl, "_blank");
      
      // Reset form fields
      setName("");
      setEmail("");
      setPhone("");
      setDetails("");
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 bg-dark-charcoal text-white overflow-hidden border-t border-gold/10">
      {/* Background spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Initiate post-production
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Hire Our <span className="gold-text-gradient bg-clip-text text-transparent">Agency</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed mb-6">
            Ready to scale your retention and deliver beautiful, world-class cinematic video edits? Connect with us below, and we'll reply within 12 hours.
          </p>
          <div className="flex justify-center">
            <a
              href="https://youtube.com/@csfacts-y6e?si=XXYnQEP3-4WPKszb"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-xs font-semibold text-white tracking-widest uppercase transition-all duration-300 shadow-lg shadow-red-600/10 group"
            >
              <Youtube className="w-5 h-5 text-red-500 fill-red-500/10 group-hover:scale-110 transition-transform" />
              <span>Visit Our YouTube Channel</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start" id="contact-workspace">
          {/* Left Column: Contact Channels & Social Profile Links */}
          <div className="lg:col-span-5 space-y-12" id="contact-channels-panel">
            <div className="space-y-4">
              <span className="text-xs font-mono tracking-widest text-gold uppercase block">
                // Direct Communication
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Contact Mr. Chandra Sekhar Sahoo
              </h3>
              <p className="font-sans font-light text-xs text-gray-400 leading-relaxed">
                Connect directly for prompt technical consultations regarding bulk video editing retainer pricing or special project pipelines.
              </p>
            </div>

            {/* Direct Channel list */}
            <div className="space-y-6" id="direct-contact-items">
              <a href="mailto:csekharsahoo88@gmail.com" className="flex gap-4 items-center group/item hover:opacity-95 transition-opacity block">
                <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/15 group-hover/item:border-gold/40 flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">EMAIL</h4>
                  <p className="text-sm font-sans text-white group-hover/item:text-gold transition-colors">
                    csekharsahoo88@gmail.com
                  </p>
                </div>
              </a>

              <a href="tel:+919692371186" className="flex gap-4 items-center group/item hover:opacity-95 transition-opacity block">
                <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/15 group-hover/item:border-gold/40 flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">DIRECT PHONE</h4>
                  <p className="text-sm font-sans text-white group-hover/item:text-gold transition-colors">
                    +91 96923 71186
                  </p>
                </div>
              </a>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">OFFICE HEADQUARTERS</h4>
                  <p className="text-sm font-sans text-white">
                    Markona, Balasore, Odisha
                  </p>
                </div>
              </div>
            </div>

            {/* Social channels block */}
            <div className="space-y-4 pt-8 border-t border-white/5" id="social-channels-links">
              <h4 className="font-mono text-xs text-gray-400 uppercase tracking-widest">// Agency Channels</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://youtube.com/@csfacts-y6e?si=XXYnQEP3-4WPKszb"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-red-500 hover:border-red-500/40 hover:bg-red-500/5 transition-all flex items-center gap-2 group/yt"
                >
                  <Youtube className="w-4 h-4 text-red-500 fill-red-500/10 group-hover/yt:scale-110 transition-transform" />
                  YouTube
                </a>

                <a
                  href="https://wa.me/919692371186"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-green-500 hover:border-green-500/40 hover:bg-green-500/5 transition-all flex items-center gap-2 group/wa"
                >
                  <MessageSquare className="w-4 h-4 text-green-500 fill-green-500/10 group-hover/wa:scale-110 transition-transform" />
                  WhatsApp
                </a>

                <a
                  href="https://x.com/Chandramotion"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all flex items-center gap-2 group/x"
                >
                  <Twitter className="w-4 h-4 text-white fill-white/5 group-hover/x:scale-110 transition-transform" />
                  X
                </a>

                <a
                  href="https://www.instagram.com/the_mo.tion?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-pink-500 hover:border-pink-500/40 hover:bg-pink-500/5 transition-all flex items-center gap-2 group/ig"
                >
                  <Instagram className="w-4 h-4 text-pink-500 fill-pink-500/10 group-hover/ig:scale-110 transition-transform" />
                  Instagram
                </a>

                <a
                  href="https://www.facebook.com/share/1LUPggmgn1/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-blue-500 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all flex items-center gap-2 group/fb"
                >
                  <Facebook className="w-4 h-4 text-blue-500 fill-blue-500/10 group-hover/fb:scale-110 transition-transform" />
                  Facebook
                </a>

                <a
                  href="https://www.linkedin.com/in/chandra-motion-950617395?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded bg-black/40 border border-white/5 text-xs text-gray-300 hover:text-sky-500 hover:border-sky-500/40 hover:bg-sky-500/5 transition-all flex items-center gap-2 group/li"
                >
                  <Linkedin className="w-4 h-4 text-sky-500 fill-sky-500/10 group-hover/li:scale-110 transition-transform" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7 bg-black rounded-2xl border border-white/5 p-6 sm:p-10 relative overflow-hidden" id="contact-form-panel">
            <AnimatePresence mode="wait">
              {submitted ? (
                /* Success overlay feedback */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-2xl text-white tracking-tight">Transmission Ready</h3>
                    <p className="font-sans font-light text-xs text-gray-400 mt-2 max-w-sm leading-relaxed">
                      Thank you! Your project details have been formatted. If you weren't automatically redirected, please click the button below to message us directly on WhatsApp and secure your spot.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded bg-gold text-black text-[11px] font-mono uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Chat on WhatsApp
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded bg-dark-charcoal text-[11px] font-mono uppercase tracking-widest text-gold hover:text-white hover:bg-black transition-colors border border-gold/20"
                    >
                      Submit another
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Luxury Booking Form */
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6 relative"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Mr. Alex Wanderlust"
                        className="w-full bg-dark-charcoal border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full bg-dark-charcoal border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">Your Phone (Optional)</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 019-2834"
                        className="w-full bg-dark-charcoal border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>

                    {/* Dynamic Project Budget Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-2 font-mono text-[10px] text-gray-400">
                        <span className="uppercase tracking-widest">Project Budget</span>
                        <span className="text-gold font-bold">₹{budget === 10000 ? "10,000+" : budget.toLocaleString()}</span>
                      </div>
                      <input
                        type="range"
                        min="300"
                        max="10000"
                        step="100"
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full accent-gold bg-dark-charcoal rounded-lg appearance-none h-1.5 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">Project Details *</label>
                    <textarea
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Please describe your video post-production needs, expected deliverables, video references, or custom timelines..."
                      className="w-full h-32 bg-dark-charcoal border border-white/10 rounded px-4 py-3 text-xs tracking-wide text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors font-sans resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full group py-4 rounded text-xs tracking-widest uppercase font-accent font-bold text-black bg-gold border border-gold hover:bg-black hover:text-gold transition-all duration-500 hover:shadow-gold disabled:opacity-50"
                  >
                    {sending ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-black group-hover:text-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        TRANSMITTING INQUIRY...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-3.5 h-3.5" />
                        SUBMIT PROJECT ENQUIRY
                      </span>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
