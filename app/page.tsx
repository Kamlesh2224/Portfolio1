"use client";
import dynamic from "next/dynamic";
import Loader from "./components/ui/Loader";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

// Dynamically imported safely without HTML fallbacks breaking the canvas context
const Scene = dynamic(() => import("./components/canvas/Scene"), { ssr: false });
const Experience = dynamic(() => import("./components/canvas/Experience"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen text-slate-100 bg-black overflow-x-hidden">
      <Loader />
      
      {/* 3D Canvas Layer */}
      <Scene>
        <Experience />
      </Scene>
      
      {/* 2D HTML UI Layer */}
      <div className="relative z-10 w-full">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
        
        
      </div>
    </main>
  );
}