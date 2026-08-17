"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import React, { useState, useSyncExternalStore } from "react";

// Helper functions for useSyncExternalStore hydration boundaries
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Contact() {
  const isMounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Spotlight mouse tracking setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Softened spotlight opacity to reduce high-contrast glare
  const spotlightBg = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(186, 219, 162, 0.04), transparent 75%)`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (!isMounted) {
    return <section id="contact" className="relative min-h-screen w-full bg-[#050608] border-t border-[#12141C]" />;
  }

  return (
    <section id="contact" className="relative min-h-screen w-full bg-[#050608] border-t border-[#12141C] flex flex-col items-center justify-center py-20 md:py-28 px-4 sm:px-6 md:px-12 overflow-hidden select-none">
      
      {/* Muted Ambient Background Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#BADBA2]/[0.01] rounded-full filter blur-[140px] pointer-events-none" />

      {/* Main Structural Content Box */}
      <div className="max-w-4xl lg:max-w-5xl w-full flex flex-col gap-10 relative z-10">
        
        {/* Title Header Block */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-3"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-[#F8FAFC] uppercase">
            Get In Touch
          </h2>
          <div className="h-[2px] w-16 bg-[#BADBA2]/40 rounded-full" />
        </motion.div>

        {/* Bento Layout Grid Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 w-full items-stretch">
          
          {/* Left Column: Communications Meta-Informer Box */}
          <motion.div
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative lg:col-span-3 overflow-hidden bg-[#0D0E12] border border-[#1E2230] rounded-2xl p-6 sm:p-8 group flex flex-col justify-between gap-12 transform-gpu"
          >
            {/* Soft Interactive Spotlight layer */}
            <motion.div
              className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
              style={{ background: spotlightBg }}
            />

            <div className="relative z-10 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[#F1F5F9]">
                Let&apos;s Build Something Exceptional
              </h3>
              {/* Lifted to high-contrast gray #94A3B8 for clean eye movement */}
              <p className="text-[#94A3B8] text-sm leading-relaxed font-light">
                Whether you are trying to design a high-fidelity frontend micro-interaction layer or optimize complex backend relational DB pipelines, drop me a message.
              </p>
            </div>

            {/* Grounded Technical Grid Meta Details */}
            <div className="relative z-10 space-y-6 font-mono text-xs text-[#64748B]">
              <div className="space-y-1.5">
                <div className="text-[#BADBA2] text-[10px] font-bold tracking-widest uppercase opacity-90">Direct Transmission</div>
                <a href="mailto:kamleshbehera420@gmail.com" className="text-[#E2E8F0] hover:text-white block transition-colors duration-200 text-sm font-sans font-medium">
                  kamleshbehera420@gmail.com
                </a>
              </div>

              <div className="space-y-1.5">
                <div className="text-[#BADBA2] text-[10px] font-bold tracking-widest uppercase opacity-90">Base Coordinates</div>
                <div className="text-[#E2E8F0] text-sm font-sans font-medium">Pune, MH, India [IST]</div>
              </div>

              <div className="pt-4 border-t border-[#1E2230] flex gap-5 text-[11px] font-semibold">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[#64748B] hover:text-[#BADBA2] transition-colors duration-200 tracking-wider">GITHUB</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#64748B] hover:text-[#BADBA2] transition-colors duration-200 tracking-wider">LINKEDIN</a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Transmission Form Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-2 bg-[#0D0E12] border border-[#1E2230] rounded-2xl p-6 sm:p-8 relative z-10 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between gap-5">
              
              <div className="space-y-4">
                {/* Full Name Node */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#64748B] uppercase block font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-[#050608] border border-[#1E2230] rounded-xl px-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#BADBA2]/30 focus:bg-black/60 transition-all duration-200 font-sans"
                  />
                </div>

                {/* Email Router Address Node */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#64748B] uppercase block font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="your.email@domain.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-[#050608] border border-[#1E2230] rounded-xl px-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#BADBA2]/30 focus:bg-black/60 transition-all duration-200 font-sans"
                  />
                </div>

                {/* Main Message Payload Textarea Node */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#64748B] uppercase block font-bold">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your project requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-[#050608] border border-[#1E2230] rounded-xl px-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#BADBA2]/30 focus:bg-black/60 transition-all duration-200 font-sans resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* High Performance Submit Action Triggers */}
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className={`w-full font-mono text-xs font-bold tracking-widest uppercase py-3 rounded-xl border transition-all duration-200 flex items-center justify-center gap-2 relative overflow-hidden active:scale-[0.99] group mt-auto
                  ${submitted 
                    ? "bg-[#BADBA2]/10 border-[#BADBA2]/50 text-[#BADBA2]" 
                    : "bg-[#161922] hover:bg-[#BADBA2]/10 border-transparent hover:border-[#BADBA2]/30 text-[#E2E8F0] hover:text-white"
                  }
                  disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : submitted ? (
                  <span>SEND ✓</span>
                ) : (
                  <>
                    <span>SEND</span>
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform text-[#BADBA2]" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.768 59.768 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}