"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ROTATING_WORDS = ["Digital Platforms.", "MERN Systems.", "Interactive Scenes."];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelCanvasRef = useRef<HTMLCanvasElement>(null);
  
  // Typewriter Loop States
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Mouse vector hooks for physics interaction mapping
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // --- Effect 1: Typewriter Word Rotator Logic ---
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fullWord = ROTATING_WORDS[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  // --- Effect 2: Global Background Particle Field and 3D Model Rendering ---
  useEffect(() => {
    const bgCanvas = canvasRef.current;
    const modelCanvas = modelCanvasRef.current;
    if (!bgCanvas || !modelCanvas) return;

    const bgCtx = bgCanvas.getContext("2d");
    const modelCtx = modelCanvas.getContext("2d");
    if (!bgCtx || !modelCtx) return;

    let animationFrameId: number;
    let bgParticles: Array<{ x: number; y: number; baseX: number; baseY: number; size: number; density: number; color: string; }> = [];

    // --- 3D Model Polyhedron Geometry Definitions (X, Y, Z) ---
    const vertices = [
      { x: 0, y: -1.8, z: 0 },    // Top Apex Point
      { x: 1, y: 0, z: 1 },       // Core Quad Nodes
      { x: -1, y: 0, z: 1 },
      { x: -1, y: 0, z: -1 },
      { x: 1, y: 0, z: -1 },
      { x: 0, y: 1.8, z: 0 }     // Bottom Apex Point
    ];

    const faces = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], // Top structural shells
      [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]  // Bottom structural shells
    ];

    let angleX = 0;
    let angleY = 0;

    const resizeCanvas = () => {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      
      // Responsive constraints for the 3D model viewport canvas
      const size = window.innerWidth < 400 ? 160 : window.innerWidth < 640 ? 200 : window.innerWidth < 1024 ? 320 : 420;
      modelCanvas.width = size;
      modelCanvas.height = size;
      initBgParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    // Responsive interaction mapping for mobile touchscreens
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = e.touches[0].clientX;
        mouseRef.current.targetY = e.touches[0].clientY;
      }
    };

    const initBgParticles = () => {
      bgParticles = [];
      const count = Math.floor((bgCanvas.width * bgCanvas.height) / 9500);
      for (let i = 0; i < count; i++) {
        const x = Math.random() * bgCanvas.width;
        const y = Math.random() * bgCanvas.height;
        bgParticles.push({
          x, y, baseX: x, baseY: y,
          size: Math.random() * 2 + 1,
          density: Math.random() * 25 + 5,
          color: ["#E2E8F0", "#D4D8DD", "#475569"][Math.floor(Math.random() * 3)]
        });
      }
    };

    const project = (x: number, y: number, z: number) => {
      const sizeScale = modelCanvas.width * 0.32; 
      const distance = 3.5;  
      const projectedX = (x * sizeScale) / (z + distance) + modelCanvas.width / 2;
      const projectedY = (y * sizeScale) / (z + distance) + modelCanvas.height / 2;
      return { x: projectedX, y: projectedY };
    };

    const animate = () => {
      bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.08;
      m.y += (m.targetY - m.y) * 0.08;

      for (let i = 0; i < bgParticles.length; i++) {
        const p = bgParticles[i];
        const dx = m.x - p.x;
        const dy = m.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const force = (150 - distance) / 150;
          p.x -= (dx / distance) * force * p.density;
          p.y -= (dy / distance) * force * p.density;
        } else {
          p.x -= (p.x - p.baseX) / 12;
          p.y -= (p.y - p.baseY) / 12;
        }

        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        bgCtx.fillStyle = p.color;
        bgCtx.fill();
      }

      modelCtx.clearRect(0, 0, modelCanvas.width, modelCanvas.height);

      angleY += 0.01 + (m.targetX - window.innerWidth / 2) * 0.00003;
      angleX += 0.008 + (m.targetY - window.innerHeight / 2) * 0.00003;

      const radX = angleX;
      const radY = angleY;

      const transformedVertices = vertices.map((v) => {
        const x1 = v.x * Math.cos(radY) - v.z * Math.sin(radY);
        const z1 = v.z * Math.cos(radY) + v.x * Math.sin(radY);
        const y2 = v.y * Math.cos(radX) - z1 * Math.sin(radX);
        const z2 = z1 * Math.cos(radX) + v.y * Math.sin(radX);
        return project(x1, y2, z2);
      });

      faces.forEach((face, index) => {
        const p1 = transformedVertices[face[0]];
        const p2 = transformedVertices[face[1]];
        const p3 = transformedVertices[face[2]];

        modelCtx.beginPath();
        modelCtx.moveTo(p1.x, p1.y);
        modelCtx.lineTo(p2.x, p2.y);
        modelCtx.lineTo(p3.x, p3.y);
        modelCtx.closePath();

        const alphaGlow = 0.04 + (index % 4) * 0.02;
        modelCtx.fillStyle = `rgba(226, 232, 240, ${alphaGlow})`;
        modelCtx.fill();

        modelCtx.strokeStyle = "rgba(241, 245, 249, 0.25)"; 
        modelCtx.lineWidth = 1;
        modelCtx.stroke();
      });

      transformedVertices.forEach((v) => {
        modelCtx.beginPath();
        modelCtx.arc(v.x, v.y, 3, 0, Math.PI * 2);
        modelCtx.fillStyle = "#D4D8DD";
        modelCtx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center items-center bg-black overflow-hidden select-none px-4 sm:px-8 md:px-12 lg:px-24 pt-20 pb-6 md:py-0">
      
      {/* Background Layer Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none w-full h-full" aria-hidden="true" />

      {/* Cyber Mesh Dot grid layout - Monochrome */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#475569_1px,transparent_1px),linear-gradient(to_bottom,#475569_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)] opacity-10 pointer-events-none z-1" />

      {/* Content Layout wrapper - Switched to a tightly aligned flex container on mobile */}
      <div className="max-w-7xl w-full mx-auto flex flex-col justify-start md:justify-center items-center md:grid md:grid-cols-2 gap-2 md:gap-8 relative z-10">
        
        {/* 3D Crystal Polyhedron Model (Controlled tight height layout for mobile screen) */}
        <div className="flex justify-center items-center w-full relative h-[160px] sm:h-[220px] md:h-auto order-first md:order-last mb-1 md:mb-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Ambient Radial glow background */}
            <div className="absolute w-28 h-28 sm:w-56 bg-slate-400/[0.04] rounded-full filter blur-[40px] pointer-events-none" />
            
            {/* The Interactive 3D Canvas Mesh */}
            <canvas
              ref={modelCanvasRef}
              role="img"
              aria-label="Interactive 3D crystal model"
              tabIndex={0}
              className="relative z-10 cursor-pointer drop-shadow-[0_0_25px_rgba(241,245,249,0.08)] hover:scale-105 transition-transform duration-500 max-w-full h-auto"
            />
          </motion.div>
        </div>

        {/* Left Column: Typography Interface Layout */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full text-center md:text-left flex flex-col items-center md:items-start"
        >
          <p className="text-sm sm:text-lg md:text-2xl font-extrabold tracking-tight text-green-300 mb-0.5 md:mb-3">
            Hello, I am Kamlesh,
          </p>
          
          {/* Eliminated massive layout gap adjustments by pulling min-h down tightly on mobile screens */}
          <h1 className="text-3xl xs:text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter leading-tight text-[#F1F5F9] min-h-[85px] xs:min-h-[100px] sm:min-h-[120px] md:min-h-[160px] lg:min-h-[200px] w-full">
            Designing Complex <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-400 via-slate-300 to-[#F1F5F9] inline-block whitespace-normal break-words">
              {currentText}
              <span className="text-[#E2E8F0] animate-pulse ml-1">|</span>
            </span>
          </h1>
          
          <p className="mt-2 md:mt-4 text-[#8a99ad] text-xs sm:text-sm md:text-base max-w-xs sm:max-w-md md:max-w-lg font-light leading-relaxed px-2 md:px-0">
            I balance full-stack engineering mechanics with responsive, interactive environments. Focused on building clean backend architectures and polished frontend interfaces.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center md:items-start gap-3 sm:gap-6 w-full max-w-[240px] sm:max-w-none sm:w-auto px-2 md:px-0">
            <motion.a 
              href="/resume.pdf" 
              download="Kamlesh_Behera_Resume.pdf"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto text-center px-5 py-2.5 bg-gradient-to-r from-slate-300 to-slate-400 text-black rounded-lg font-mono text-[10px] sm:text-xs tracking-widest shadow-lg active:scale-95"
            >
              DOWNLOAD RESUME
            </motion.a>
            <motion.a 
              href="#contact" 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto text-center px-5 py-2.5 bg-[#0F1115]/60 border border-[#16181D] text-[#E2E8F0] rounded-lg font-mono text-[10px] sm:text-xs tracking-widest backdrop-blur-sm active:scale-95"
            >
              GET_IN_TOUCH
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}