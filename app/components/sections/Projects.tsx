"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import React, { useRef, useEffect, useState } from "react";

const PROJECTS_DATA = [
  {
    title: "AI-Powered Search Engine",
    description: "Built a production-grade Retrieval-Augmented Generation (RAG) pipeline optimized for semantic web searches.",
    tech: ["React", "Node.js", "Supabase", "Vector DB"],
    image: "/project-search.jpg", 
    github: "https://github.com/yourusername/ai-search-engine",
  },
  {
    title: "Enterprise Assets Ecosystem",
    description: "Designed an automated system tracking lifecycle and sustainability loops for corporate IT hardware assets.",
    tech: ["Next.js", "Express", "MongoDB Atlas"],
    image: "/project-assets.jpg",
    github: "https://github.com/yourusername/enterprise-assets",
  },
  {
    title: "Dynamic Feedback Framework",
    description: "Developed an institutional appraisal dashboard scaling metrics analysis across departments seamlessly.",
    tech: ["PHP", "XAMPP", "Tailwind CSS"],
    image: "/project-feedback.jpg",
    github: "https://github.com/yourusername/feedback-framework",
  },
];

// Duplicating the data to ensure seamless continuous loop without blank spaces
const DUPLICATED_PROJECTS = [...PROJECTS_DATA, ...PROJECTS_DATA, ...PROJECTS_DATA];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS_DATA[0] | null>(null);

  return (
    <section id="projects" className="relative min-h-screen w-full py-16 sm:py-24 md:py-32 bg-black border-t border-[#16181D] flex flex-col justify-center overflow-hidden">
      {/* 1. INTERACTIVE 3D BACKGROUND CANVAS */}
      <Interactive3DBackground />

      {/* Ambient background glow - Monochrome subtle highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-slate-400/[0.03] blur-[100px] sm:blur-[150px] pointer-events-none rounded-full" />

      <div className="w-full relative z-10 px-4 sm:px-8 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#F1F5F9] mt-4">
              Selected Projects
            </h2>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-slate-300 to-slate-500 mt-4 rounded-full" />
          </motion.div>
        </div>

        {/* INFINITE LOOP CONTAINER */}
        <div className="w-full relative overflow-hidden py-6 mask-gradient [perspective:1200px]">
          <motion.div 
            className="flex gap-4 sm:gap-8 w-max will-change-transform"
            animate={{
              x: selectedProject ? 0 : [0, "-33.33%"]
            }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity,
            }}
            // Pauses ticker animation when a modal pop-up is active
            style={{ animationPlayState: selectedProject ? "paused" : "running" }}
          >
            {DUPLICATED_PROJECTS.map((project, index) => (
              <div 
                key={index} 
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer"
              >
                <Floating3DCard project={project} index={index} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* POP-UP MODAL VIEW */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop Blur Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row my-auto max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
            >
              {/* Close Cross Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 p-2 bg-slate-950/60 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-800/80 rounded-full transition-all duration-200 group"
                aria-label="Close modal"
              >
                <svg className="w-4 h-4 sm:w-5 h-5 transform group-hover:rotate-90 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Image Section */}
                <div className="w-full md:w-1/2 h-44 sm:h-52 md:h-auto relative bg-slate-950 flex-shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 via-transparent to-transparent" />
              </div>

              {/* Modal Content Details */}
              <div className="w-full md:w-1/2 p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 bg-clip-text bg-gradient-to-r from-indigo-200 to-cyan-200">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {selectedProject.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-5">
                    {selectedProject.tech.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] sm:text-xs font-mono px-2.5 py-1 bg-slate-950 border border-slate-800 text-cyan-400 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors w-full py-2.5 sm:py-3 rounded-xl mt-6 sm:mt-8 shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  <span>Explore Source Code</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==========================================
   INTERACTIVE 3D BACKGROUND COMPONENT
   ========================================== */
function Interactive3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, realX: 0, realY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const numParticles = Math.min(60, Math.floor((width * height) / 25000)); // Dynamic capacity based on screen width
    const particles: Array<{ 
      x: number; y: number; z: number; 
      ox: number; oy: number; 
      baseSize: number; color: string 
    }> = [];

    for (let i = 0; i < numParticles; i++) {
      const origX = (Math.random() - 0.5) * width * 1.5;
      const origY = (Math.random() - 0.5) * height * 1.5;
      particles.push({
        x: origX,
        y: origY,
        ox: origX,
        oy: origY,
        z: Math.random() * 800 + 200,
        baseSize: Math.random() * 1.5 + 1,
        color: i % 3 === 0 ? "rgba(99, 102, 241," : "rgba(34, 211, 238,",
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.4;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.4;
      mouseRef.current.realX = e.clientX;
      mouseRef.current.realY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const fl = 450;

      particles.forEach((p, index) => {
        p.z -= 0.5;
        if (p.z <= 0) {
          p.z = 1000;
          p.x = p.ox = (Math.random() - 0.5) * width * 1.5;
          p.y = p.oy = (Math.random() - 0.5) * height * 1.5;
        }

        const calculatedX = p.x - mouseRef.current.x;
        const calculatedY = p.y - mouseRef.current.y;
        const k = fl / p.z;
        const screenX = calculatedX * k + width / 2;
        const screenY = calculatedY * k + height / 2;

        const dx = mouseRef.current.realX - screenX;
        const dy = mouseRef.current.realY - screenY;
        const sDist = Math.hypot(dx, dy);
        const forceRadius = 150;

        if (sDist < forceRadius) {
          const force = (forceRadius - sDist) / forceRadius;
          p.x -= (dx / sDist) * force * 8 * (p.z / fl);
          p.y -= (dy / sDist) * force * 8 * (p.z / fl);
        } else {
          p.x += (p.ox - p.x) * 0.03;
          p.y += (p.oy - p.y) * 0.03;
        }

        const size = p.baseSize * k;

        if (screenX >= 0 && screenX <= width && screenY >= 0 && screenY <= height) {
          const depthAlpha = Math.min(1, (1000 - p.z) / 700) * 0.4;
          ctx.beginPath();
          ctx.arc(screenX, screenY, Math.max(0.5, size), 0, Math.PI * 2);
          ctx.fillStyle = `${p.color} ${depthAlpha})`;
          ctx.fill();

          for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const distZ = Math.abs(p.z - p2.z);
            if (distZ < 80) {
              const k2 = fl / p2.z;
              const sX2 = (p2.x - mouseRef.current.x) * k2 + width / 2;
              const sY2 = (p2.y - mouseRef.current.y) * k2 + height / 2;

              const distance = Math.hypot(screenX - sX2, screenY - sY2);
              if (distance < 100) {
                ctx.beginPath();
                ctx.moveTo(screenX, screenY);
                ctx.lineTo(sX2, sY2);
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 * (1 - distance / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
              }
            }
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

/* ==========================================
   3D FLOATING GLASSMORPHIC CARD COMPONENT
   ========================================== */
function Floating3DCard({ project, index }: { project: typeof PROJECTS_DATA[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cardPxX = useMotionValue(0);
  const cardPxY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]); // Toned down slightly for modern performance feel
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  const contentTranslateX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const contentTranslateY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  const shineX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const shineY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const spotlightBackground = useTransform(
    [cardPxX, cardPxY],
    ([cx, cy]) => `radial-gradient(300px circle at ${cx}px ${cy}px, rgba(99, 102, 241, 0.12), transparent 85%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    const xCoord = (e.clientX - box.left) / box.width - 0.5;
    const yCoord = (e.clientY - box.top) / box.height - 0.5;

    mouseX.set(xCoord);
    mouseY.set(yCoord);

    cardPxX.set(e.clientX - box.left);
    cardPxY.set(e.clientY - box.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative p-5 sm:p-6 bg-gradient-to-br from-slate-900/40 to-slate-950/70 border border-slate-800/80 rounded-2xl flex flex-col justify-between group hover:border-indigo-500/30 backdrop-blur-md transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] cursor-pointer overflow-hidden flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px]"
    >
      {/* Proximity Spotlight */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
        style={{ background: spotlightBackground }}
      />

      {/* Specular Lighting */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-indigo-500/5 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-screen z-10"
        style={{ backgroundPosition: `${shineX} ${shineY}` }}
      />

      {/* Inside Corner Targets */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-slate-800 group-hover:border-indigo-500/40 transition-colors duration-300 rounded-tl z-10" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-slate-800 group-hover:border-cyan-500/40 transition-colors duration-300 rounded-br z-10" />

      {/* Main Structural Layout Wrapper */}
      <div className="relative z-20 flex flex-col h-full justify-between" style={{ transformStyle: "preserve-3d" }}>
        
        {/* 3D PROJECT SCREENSHOT IMAGE CONTAINER */}
        <motion.div 
          style={{
            x: contentTranslateX,
            y: contentTranslateY,
            z: 30,
          }}
          className="relative w-full h-36 sm:h-44 rounded-xl overflow-hidden border border-slate-800/60 bg-slate-950 group-hover:border-indigo-500/20 transition-colors duration-300 shadow-inner mb-4 sm:mb-5"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 to-slate-900 pointer-events-none z-0" />
          <img 
            src={project.image} 
            alt={`${project.title} screenshot preview`}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-103 transition-all duration-500 ease-out" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
        </motion.div>

        {/* Content Details Block */}
        <motion.div
          style={{
            x: contentTranslateX,
            y: contentTranslateY,
            z: 45,
          }}
          className="flex-1 mb-4 sm:mb-6"
        >
          <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-300 group-hover:to-cyan-300 transition-all duration-300">
            {project.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </motion.div>

        {/* Footer Interaction Elements */}
        <div className="flex flex-col gap-4 mt-auto" style={{ transform: "translateZ(60px)" }}>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="text-[9px] sm:text-[10px] font-mono px-2.5 py-1 bg-slate-950/80 rounded-md text-indigo-300 border border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}