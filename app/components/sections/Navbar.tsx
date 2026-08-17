"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Layers, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [showSymbol, setShowSymbol] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const firstFocusableRef = useRef<HTMLAnchorElement | null>(null);

  // Track scroll position to show/hide the top-right symbol
  useEffect(() => {
    const handleScroll = () => {
      setShowSymbol(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and trap focus when the menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsMenuOpen(false);
        if (e.key === "Tab" && menuRef.current) {
          const focusable = menuRef.current.querySelectorAll<HTMLElement>(
            'a, button, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            (last as HTMLElement).focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            (first as HTMLElement).focus();
          }
        }
      };

      window.addEventListener("keydown", handleKey);
      // Focus first link for keyboard users
      setTimeout(() => firstFocusableRef.current?.focus(), 0);

      return () => {
        window.removeEventListener("keydown", handleKey);
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isMenuOpen]);

  return (
    <>
      {/* 1. STATIC NAVBAR: Fully centered layout for name on mobile, standard layout on desktop */}
      <AnimatePresence>
        {!showSymbol && (
          <motion.div 
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-6 left-0 w-full px-6 flex justify-center z-40"
          >
            <div className="w-full max-w-3xl border border-white/[0.05] bg-neutral-950/40 backdrop-blur-md rounded-full px-6 py-3 flex justify-center md:justify-between items-center">
              
              <a href="#" className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-slate-200 mx-auto md:mx-0">
                <Layers size={14} className="text-[#80EF80]" />
                <span>KAMLESH BEHERA</span>
              </a>

              {/* Navigation links hidden on mobile layout to avoid overlap/truncation */}
              <div className="hidden md:flex items-center gap-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setActiveLink(link.name)}
                    className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                      activeLink === link.name ? "text-[#80EF80]" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FLOATING CORNER SYMBOL / MOBILE LOGO BUTTON */}
      <AnimatePresence>
        {showSymbol && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="quick-nav"
            className="fixed top-4 right-4 md:top-6 md:right-6 z-50 p-3.5 bg-neutral-950/90 border border-white/[0.08] text-[#80EF80] hover:text-white rounded-full shadow-xl backdrop-blur-md transition-colors pointer-events-auto md:rounded-xl touch-target"
          >
            <Layers size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 3. QUICK-ACCESS OVERLAY: Opens when the corner symbol is clicked */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-md z-50 flex justify-end p-4 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="w-full max-w-xs bg-neutral-950 border border-white/[0.08] rounded-2xl p-6 flex flex-col justify-between shadow-2xl h-fit mt-14 md:mt-0"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
              <div>
                <div className="flex justify-between items-center border-b border-white/[0.05] pb-4 mb-4">
                  <span className="font-mono text-[10px] text-slate-500 tracking-widest">NAVIGATION</span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close navigation"
                    className="text-slate-400 hover:text-white transition-colors touch-target"
                  >
                    <X size={16} />
                  </button>
                </div>

                <nav aria-label="Primary" className="flex flex-col gap-2">
                  {NAV_LINKS.map((link, i) => (
                    <a
                      key={link.name}
                      href={link.href}
                      ref={i === 0 ? firstFocusableRef : undefined}
                      onClick={() => {
                        setActiveLink(link.name);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full py-2.5 px-4 font-mono text-xs tracking-widest uppercase rounded-xl transition-all ${
                        activeLink === link.name
                          ? "bg-[#80EF80]/10 border border-[#80EF80]/20 text-[#80EF80]"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}