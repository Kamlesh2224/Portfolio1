"use client";

import { motion, animate, useMotionValue, useTransform, type AnimationPlaybackControls, AnimatePresence } from "framer-motion";
import React, { useState, useEffect, useRef, useMemo, useSyncExternalStore } from "react";
import Image from "next/image";

// 1. Expanded skills array categorized by domain type
const SKILLS = [
  { name: "TypeScript", level: "EXPERT", desc: "Type-safe system architectures.", icon: "/icons/typescript.png", category: "Languages & Frameworks" },
  { name: "Next.js", level: "EXPERT", desc: "App Router & SSR optimization.", icon: "/icons/nextjs.png", category: "Languages & Frameworks" },
  { name: "React", level: "EXPERT", desc: "High-fidelity micro-interactions.", icon: "/icons/react.png", category: "Languages & Frameworks" },
  { name: "Node.js", level: "ADVANCED", desc: "Event-driven RESTful clusters.", icon: "/icons/nodejs.png", category: "Backend & DB" },
  { name: "PostgreSQL", level: "ADVANCED", desc: "Deep relational query optimization.", icon: "/icons/postgres.png", category: "Backend & DB" },
  { name: "Supabase", level: "ADVANCED", desc: "Edge functions & real-time listeners.", icon: "/icons/supabase.png", category: "Backend & DB" },
  { name: "Docker", level: "ADVANCED", desc: "Isolated microservices containers.", icon: "/icons/docker.png", category: "Cloud & DevOps" },
  { name: "Vector DBs", level: "ADVANCED", desc: "Production RAG vector indexing.", icon: "/icons/vectordb.png", category: "Cloud & DevOps" },
];

// Helper functions for useSyncExternalStore hydration checking
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Skills() {
  // Safe SSR hydration token without utilizing state/cascading effects
  const isMounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);

  const [activeCategory, setActiveCategory] = useState<string>("Languages & Frameworks");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  
  const rotation = useMotionValue(0);
  const inverseRotation = useTransform(rotation, (v) => -v);
  
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    return Array.from(new Set(SKILLS.map((s) => s.category)));
  }, []);

  // Filter skills belonging to the selected tab
  const filteredSkills = useMemo(() => {
    return SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  // High Visibility Particle Canvas Background
  useEffect(() => {
    if (!isMounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; color: string }> = [];
    const numParticles = window.innerWidth < 768 ? 30 : 70; 
    const connectionDistance = 120;

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || window.innerWidth;
      canvas.height = rect?.height || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const colors = ["#BADBA2", "#80EF80", "#E2E8F0", "#475569"];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5, 
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1, 
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };
    const handleMouseLeave = () => { mouseRef.current.active = false; };

    const parentElement = canvas.parentElement;
    parentElement?.addEventListener("mousemove", handleMouseMove);
    parentElement?.addEventListener("mouseleave", handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            p.x += dx * 0.01;
            p.y += dy * 0.01;
          }
        }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = hoveredIndex !== null ? 0.5 : 0.25;
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      parentElement?.removeEventListener("mousemove", handleMouseMove);
      parentElement?.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [hoveredIndex, isMounted]);

  // Orbit rotation mechanism controls
  useEffect(() => {
    if (!isMounted) return;
    controlsRef.current = animate(rotation, [rotation.get(), rotation.get() + 360], {
      duration: 40,
      ease: "linear",
      repeat: Infinity,
    });
    if (hoveredIndex !== null) controlsRef.current.pause();
    else controlsRef.current.play();

    return () => controlsRef.current?.stop();
  }, [hoveredIndex, rotation, activeCategory, isMounted]);

  // Safe fallback placeholder during server render phase
  if (!isMounted) {
    return (
      <section id="skills" className="relative min-h-screen w-full bg-[#060608] border-t border-[#16181D]" />
    );
  }

  return (
    <section id="skills" className="relative min-h-screen w-full bg-[#060608] flex flex-col items-center justify-start overflow-hidden py-16 sm:py-24 md:py-32 select-none border-t border-[#16181D]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 block" />

      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] rounded-full filter blur-[120px] transition-all duration-700 pointer-events-none z-0 ${hoveredIndex !== null ? "bg-[#80EF80]/10" : "bg-indigo-500/5"}`} />

      <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-start z-10 px-4 sm:px-6">
        
        {/* Title Block */}
        <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center pb-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-100 uppercase font-mono">Skill Stack</h2>
          <div className="h-[2px] w-12 bg-indigo-500 mt-3 mx-auto rounded-full opacity-60" />
        </motion.div>

        {/* INTERACTIVE CATEGORY TABS CONTAINER */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-800/60 backdrop-blur-md max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setHoveredIndex(null);
              }}
              className={`relative px-4 py-2 font-mono text-xs rounded-lg transition-colors duration-200 uppercase tracking-wider ${activeCategory === cat ? "text-green-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}
            >
              <span className="relative z-10">{cat}</span>
              {activeCategory === cat && (
                <motion.div layoutId="activeSkillTab" className="absolute inset-0 bg-zinc-800/80 rounded-lg border border-zinc-700/50 z-0" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
            </button>
          ))}
        </div>

        {/* ================= SKILLS GRID SHOWCASE (MOBILE VIEWPORTS) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:hidden relative z-20">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={`mob-${skill.name}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileTap={{ scale: 0.98 }}
                className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md flex flex-col justify-between gap-4 border-l-2 hover:border-l-green-400 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {!imgErrors[skill.name] && (
                      <div className="relative w-6 h-6 shrink-0">
                        <Image src={skill.icon} alt="" fill sizes="24px" className="object-contain" unoptimized onError={() => setImgErrors(p => ({ ...p, [skill.name]: true }))} />
                      </div>
                    )}
                    <h4 className="text-sm font-mono font-bold text-slate-100 tracking-wide">{skill.name}</h4>
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-wider text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">{skill.level}</span>
                </div>
                <p className="text-xs font-mono text-slate-400 leading-normal">{skill.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ================= HARDWARE-ACCELERATED ORBIT LAYER (DESKTOP & TABLET) ================= */}
        <div className="hidden md:flex relative w-[540px] h-[540px] items-center justify-center mt-2">
          
          {/* Telemetry Core Data Processor Display */}
          <div className="absolute w-[200px] h-[200px] rounded-full bg-[#111115] border border-zinc-800/80 shadow-[0_0_40px_rgba(0,0,0,0.8)] z-20 flex flex-col items-center justify-center text-center p-5 backdrop-blur-xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 rounded-full border border-indigo-500/10 animate-pulse pointer-events-none" />
            <AnimatePresence mode="wait">
              {hoveredIndex !== null && filteredSkills[hoveredIndex] ? (
                <motion.div key={filteredSkills[hoveredIndex].name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.15 }} className="flex flex-col items-center space-y-1">
                  {!imgErrors[`core-${filteredSkills[hoveredIndex].name}`] && (
                    <div className="relative w-7 h-7 mb-1">
                      <Image src={filteredSkills[hoveredIndex].icon} alt="" fill sizes="28px" className="object-contain" onError={() => setImgErrors(p => ({ ...p, [`core-${filteredSkills[hoveredIndex].name}`]: true }))} />
                    </div>
                  )}
                  <span className="text-[8px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase">{filteredSkills[hoveredIndex].level}</span>
                  <h4 className="text-xs font-mono font-bold text-slate-100 uppercase tracking-wide">{filteredSkills[hoveredIndex].name}</h4>
                  <p className="text-[10px] font-mono text-slate-400 leading-tight max-w-[145px] line-clamp-2 mt-0.5">{filteredSkills[hoveredIndex].desc}</p>
                </motion.div>
              ) : (
                <motion.div key="default-core" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[9px] font-mono text-slate-400 tracking-[0.15em] leading-relaxed">
                  [ CORE_SYSTEM ]<br />
                  <span className="opacity-60 text-[8px] text-slate-500">HOVER NODE</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dynamic Calculated Rotator Loop */}
          <motion.div style={{ rotate: rotation }} className="absolute inset-0 w-full h-full transform-gpu">
            {filteredSkills.map((skill, idx) => {
              const angle = (idx / filteredSkills.length) * 360;
              const radius = 210;
              const x = radius * Math.cos((angle * Math.PI) / 180);
              const y = radius * Math.sin((angle * Math.PI) / 180);
              const isHovered = hoveredIndex === idx;

              return (
                <div key={`orbit-${skill.name}`} className="absolute left-1/2 top-1/2 transform-gpu" style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}>
                  <motion.div
                    style={{ rotate: inverseRotation }}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    whileHover={{ scale: 1.05 }}
                    className={`px-3 py-2 rounded-lg border font-mono text-xs cursor-crosshair backdrop-blur-md transition-all duration-150 flex items-center gap-2 transform-gpu ${isHovered ? "text-green-400 shadow-[0_12px_30px_rgba(0,0,0,0.6)] z-30 border-green-500/50 bg-zinc-800/95" : "text-slate-200 border-zinc-800 bg-zinc-900/60"}`}
                  >
                    {!imgErrors[skill.name] && (
                      <div className="relative w-4 h-4 shrink-0">
                        <Image src={skill.icon} alt="" fill sizes="16px" className="object-contain" unoptimized onError={() => setImgErrors(p => ({ ...p, [skill.name]: true }))} />
                      </div>
                    )}
                    <span className="tracking-wide font-medium">{skill.name}</span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
}