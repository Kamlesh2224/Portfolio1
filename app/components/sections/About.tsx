"use client";

import React from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

// 1. Define the interface for the card data structure
interface CardData {
  id: string;
  title: string;
  content: string;
}

interface SpotlightCardProps {
  card: CardData;
  className?: string;
}

// 2. Child Component with Spotlight effect
function SpotlightCard({ card, className = "" }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const backgroundGradient = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(186, 219, 162, 0.08), transparent 80%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden bg-[#0A0C10] border border-[#16181D] hover:border-[#BADBA2]/40 rounded-2xl p-6 md:p-8 backdrop-blur-2xl transition-all duration-300 group flex flex-col justify-between ${className}`}
    >
      <motion.div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
        style={{ background: backgroundGradient }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        <div>
          <h3 className="text-lg md:text-xl font-bold tracking-tight text-[#E2E8F0] group-hover:text-white transition-colors duration-300">
            {card.title}
          </h3>

          <p className="text-[#475569] font-light text-xs sm:text-sm leading-relaxed mt-3 group-hover:text-[#E2E8F0] transition-colors duration-300">
            {card.content}
          </p>
        </div>

        {card.id === "02" && (
          <div className="font-mono text-[11px] text-[#475569] bg-black/40 p-3 rounded-lg border border-[#16181D] space-y-1">
            <div className="text-[#BADBA2] flex justify-between">
              <span>● CORE RUNTIME</span> <span className="animate-pulse">ONLINE</span>
            </div>
            <div>&gt; Next.js / Node.js Cluster Stack</div>
            <div>&gt; Architecture: Edge Managed</div>
          </div>
        )}

        {card.id === "04" && (
          <div className="flex flex-wrap gap-2 pt-2">
            {["Jujutsu Kaisen", "Lore Mapping", "Tactical Gaming"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono bg-[#16181D] text-[#BADBA2]/70 px-2 py-1 rounded border border-transparent group-hover:border-[#BADBA2]/20 transition-all duration-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// 3. Parent Grid Layout Component
export default function About() {
  // Explicitly type the raw array to match CardData rules
  const cards: CardData[] = [
    {
      id: "01",
      title: "Bridging Logic & Experience",
      content: "I am a Full-Stack System Architect based out of Pune, India, dedicated to helping modern platforms scale. I close the loop between server computational efficiency and lightweight, interactive user engagement.",
    },
    {
      id: "02",
      title: "System Infrastructure",
      content: "Specializing in robust architectures built with the MERN stack, Next.js, and managed cloud deployments. From designing complex server-side environments, I engineer for maximum fidelity.",
    },
    {
      id: "03",
      title: "Structural Philosophy",
      content: "I balance strict backend systems with fluid, edge runtimes. For me, development isn't just about making things work—it's about mathematical performance optimization where clean engineering meets fluid user interactions.",
    },
    {
      id: "04",
      title: "Beyond the Code",
      content: "When I'm away from the terminal, I dive deep into immersive world-building and narrative tracking—whether analyzing intricate combat dynamics and lore in manga/anime ecosystems like Jujutsu Kaisen or following tactical setups.",
    },
  ];

  return (
    <section id="about" className="relative min-h-screen w-full bg-black border-t border-[#16181D] flex flex-col items-center justify-center py-20 md:py-28 px-4 sm:px-6 md:px-12 overflow-hidden">
      
      {/* Background Ambient Radial Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#BADBA2]/[0.02] rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl w-full flex flex-col gap-12 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-3"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-[#F1F5F9] uppercase">
            About Me
          </h2>
        </motion.div>

        {/* Bento Grid Architecture with Responsive Col-Spans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 w-full items-stretch">
          <SpotlightCard card={cards[0]} className="col-span-1 sm:col-span-2" />
          <SpotlightCard card={cards[1]} className="col-span-1" />
          <SpotlightCard card={cards[2]} className="col-span-1" />
          <SpotlightCard card={cards[3]} className="col-span-1 sm:col-span-2" />
        </div>

      </div>
    </section>
  );
}