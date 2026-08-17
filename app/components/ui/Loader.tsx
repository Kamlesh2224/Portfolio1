"use client";

import { motion, AnimatePresence, Transition } from "framer-motion";
import { useEffect, useState } from "react";

const STATUS_MESSAGES = [
  "BOOT_CORE",
  "DECRYPT_SYS",
  "LINK_NEURAL",
  "SYNC_IFACE",
  "READY"
];

// Technical 2D Icon SVGs associated with R3F / Canvas Architectures
const SVG_ICONS = {
  database: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  meshCube: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  geometry: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeDasharray="3 3" />
      <path d="M12 6l6 10H6l6-10z" />
    </svg>
  ),
  vectorNode: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="19" r="2" />
      <line x1="6.7" y1="6.7" x2="9.9" y2="9.9" />
      <line x1="14.1" y1="14.1" x2="17.3" y2="17.3" />
    </svg>
  )
};

const FLOATING_ITEMS_TOP = [
  { id: 1, type: "meshCube", x: "18%", y: "25%", scale: 1, delay: 0 },
  { id: 2, type: "database", x: "78%", y: "30%", scale: 1.1, delay: 1.2 },
  { id: 3, type: "geometry", x: "32%", y: "65%", scale: 0.9, delay: 0.6 },
  { id: 4, type: "vectorNode", x: "84%", y: "60%", scale: 1.05, delay: 1.8 },
];

const FLOATING_ITEMS_BOTTOM = [
  { id: 5, type: "database", x: "22%", y: "30%", scale: 1.1, delay: 0.4 },
  { id: 6, type: "meshCube", x: "72%", y: "25%", scale: 0.95, delay: 2 },
  { id: 7, type: "vectorNode", x: "35%", y: "70%", scale: 1, delay: 0.8 },
  { id: 8, type: "geometry", x: "80%", y: "65%", scale: 1.05, delay: 1.4 },
];

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLive(false), 700);
          return 100;
        }
        const increment = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 130);
    return () => clearInterval(interval);
  }, []);

  const currentMessage = STATUS_MESSAGES[Math.floor((progress / 101) * STATUS_MESSAGES.length)];
  
  const shutterTransition: Transition = { 
    duration: 0.9, 
    ease: [0.85, 0, 0.15, 1] as const 
  };

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isLive && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-center items-center font-mono select-none overflow-hidden backface-hidden transform-gpu">
          
          {/* ================= SHUTTER DOORS ================= */}
          {/* Top Half Shutter: Premium Dark Shield */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-[#0A0B0D] border-b border-[#1E222B] shadow-[0_10px_30px_rgba(0,0,0,0.8)] will-change-transform overflow-hidden"
            initial={{ translateY: "0%" }}
            animate={{ translateY: "0%" }}
            exit={{ translateY: "-100%" }}
            transition={shutterTransition}
          >
            <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            {/* Top Icons: High Contrast Neon Cyan */}
            {FLOATING_ITEMS_TOP.map((item) => (
              <motion.div
                key={item.id}
                className="absolute hidden md:flex items-center justify-center p-2.5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.15)] will-change-transform"
                style={{ left: item.x, top: item.y, scale: item.scale }}
                animate={{
                  translateY: [0, -12, 0],
                  rotate: [0, 4, -4, 0]
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.delay
                }}
              >
                {SVG_ICONS[item.type as keyof typeof SVG_ICONS]}
              </motion.div>
            ))}
          </motion.div>
          
          {/* Bottom Half Shutter: Soft Eye-Friendly Off-White Screen */}
          <motion.div 
            className="absolute bottom-0 left-0 w-full h-1/2 bg-[#F4F4F5] border-t border-[#E4E4E7] shadow-[0_-10px_40px_rgba(15,17,21,0.06)] will-change-transform overflow-hidden"
            initial={{ translateY: "0%" }}
            animate={{ translateY: "0%" }}
            exit={{ translateY: "100%" }}
            transition={shutterTransition}
          >
            <div className="absolute inset-0 opacity-[0.4] bg-[linear-gradient(to_right,#E4E4E7_1px,transparent_1px),linear-gradient(to_bottom,#E4E4E7_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            {/* Bottom Icons: High Contrast Solid Slate Capsules */}
            {FLOATING_ITEMS_BOTTOM.map((item) => (
              <motion.div
                key={item.id}
                className="absolute hidden md:flex items-center justify-center p-2.5 rounded-xl border border-[#D4D4D8] bg-[#18181B] text-[#F4F4F5] shadow-[0_8px_24px_rgba(24,24,27,0.2)] will-change-transform"
                style={{ left: item.x, top: item.y, scale: item.scale }}
                animate={{
                  translateY: [0, 12, 0],
                  rotate: [0, -4, 4, 0]
                }}
                transition={{
                  duration: 7.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.delay
                }}
              >
                {SVG_ICONS[item.type as keyof typeof SVG_ICONS]}
              </motion.div>
            ))}
          </motion.div>

          {/* ================= CENTRAL CIRCULAR CORE ================= */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative z-10 flex flex-col items-center justify-center will-change-[transform,opacity] max-w-full px-4"
            >
            <div className="relative w-32 h-32 flex items-center justify-center bg-[#090B0E] rounded-full border border-[#1E242F] p-2 shadow-[0_0_50px_rgba(0,0,0,0.85),inset_0_2px_4px_rgba(255,255,255,0.05)]">
              
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-1.5 rounded-full border border-dashed border-slate-700/60 pointer-events-none will-change-transform"
              />

              <svg className="w-full h-full -rotate-90 transform backface-hidden" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  className="stroke-[#1E293B]"
                  strokeWidth="2.5"
                  fill="transparent"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={radius}
                  className="stroke-[#F8FAFC] drop-shadow-[0_0_8px_rgba(248,250,252,0.65)] will-change-[stroke-dashoffset]"
                  strokeWidth="3.5"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset }}
                  transition={{ ease: "linear", duration: 0.13 }}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-[16px] font-black tracking-tight text-[#F8FAFC]">
                  {progress}%
                </span>
                <motion.span 
                  key={currentMessage}
                  initial={{ opacity: 0, translateY: 3 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="text-[8px] text-slate-400 uppercase font-black tracking-[0.2em] mt-1 bg-zinc-900/80 px-1.5 py-0.5 rounded border border-zinc-800/50 scale-90 will-change-[transform,opacity]"
                >
                  {currentMessage}
                </motion.span>
              </div>
            </div>

            <div className="absolute -z-10 w-28 h-28 bg-black/40 rounded-full blur-2xl pointer-events-none" />
          </motion.div>

          {/* Ambient Noise Layer */}
            <motion.div
              initial={{ opacity: 0.02 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay will-change-opacity"
            />
        </div>
      )}
    </AnimatePresence>
  );
}