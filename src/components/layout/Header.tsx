"use client";

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Instagram, Youtube, ArrowUpRight, Globe, LogOut } from "lucide-react";
import logo from "@/assets/logo.png";

const menuLinks = [
  { name: "Collection", path: "/collection", desc: "200+ Exotic Units", img: "01" },
  { name: "PriorityPlus", path: "/priority-plus", desc: "Find a Location", img: "02" },
  { name: "Services", path: "/services", desc: "VIP Maintenance", img: "03" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userData, setUserData] = useState<{ fullName: string } | null>(null);
  
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Check for logged in user on mount and when location changes
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user data");
      }
    } else {
      setUserData(null);
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100%";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.height = "auto";
    }
  }, [isMenuOpen]);

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserData(null);
    navigate("/login");
  };

  return (
    <>
      {/* 1. STATUS BAR */}
      <div className="bg-[#050505] text-[9px] font-mono tracking-[0.3em] text-zinc-500 py-2 px-10 border-b border-white/5 flex justify-between items-center uppercase hidden md:flex relative z-[60]">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <Globe className="w-3 h-3" /> Global Presence
          </span>
          <span>EST. 2026</span>
        </div>
        <div className="flex gap-8">
          <a href="tel:9999" className="hover:text-white transition-colors">Support: +91 9999 9999</a>
          <span className="text-zinc-800">//</span>
          <span className="text-zinc-400 italic">Experience Perfection</span>
        </div>
      </div>

      {/* 2. FLOATING HEADER */}
      <header className={`fixed left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-[1800px] transition-all duration-500 rounded-2xl ${
        isScrolled 
        ? "top-4 bg-black/40 backdrop-blur-2xl border border-white/10 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
        : "top-2 md:top-12 bg-transparent py-6"
      }`}>
        <div className="px-4 md:px-10 flex items-center justify-between">
          <Link to="/" className="relative z-10 shrink-0">
            <img src={logo} alt="LOGO" className="h-6 md:h-10 object-contain invert brightness-200" />
          </Link>

          <div className="flex items-center gap-2 md:gap-6">
            {/* AUTHENTICATION SECTION */}
            <div className="flex items-center gap-2">
              {userData ? (
                // LOGGED IN VIEW
                <div className="flex items-center gap-3">
                  <div className="hidden lg:flex flex-col items-end">
                    <span className="text-[8px] text-zinc-500 font-mono uppercase tracking-widest">Authorized</span>
                    <span className="text-[11px] text-white font-black uppercase tracking-tighter">
                      {userData.fullName.split(' ')[0]}
                    </span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 md:p-2.5 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500 hover:bg-orange-500 hover:text-white transition-all cursor-pointer"
                    title="Logout"
                  >
                    <LogOut className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                </div>
              ) : (
                // LOGGED OUT VIEW
                <Link 
                  to="/login" 
                  className="text-white flex items-center gap-2 group transition-all duration-300"
                >
                  <div className="p-2 md:p-2.5 rounded-full border border-white/10 group-hover:border-white/50 group-hover:bg-white/10 transition-all">
                    <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all hidden lg:block">
                    Login
                  </span>
                </Link>
              )}
            </div>

            {/* Burger Menu */}
            <button 
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-3 md:gap-4 group bg-white text-black px-4 md:px-5 py-2 rounded-full hover:bg-zinc-200 transition-all cursor-pointer relative z-[110]"
            >
              <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase">Menu</span>
              <div className="flex flex-col gap-1 items-start">
                <div className="h-[1.5px] w-3 md:w-4 bg-black" />
                <div className="h-[1.5px] w-2 bg-black group-hover:w-3 md:group-hover:w-4 transition-all" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* 3. FULL SCREEN MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black p-6 md:p-12 flex flex-col h-[100dvh] w-screen overflow-hidden touch-none"
          >
            <div className="flex justify-between items-center shrink-0 h-16 md:h-20">
              <span className="text-white/20 font-mono text-[10px] md:text-xs tracking-widest uppercase">
                {userData ? `ACCESS_GRANTED // ${userData.fullName}` : "MENU OVERRIDE // 0.1"}
              </span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-white/10 rounded-full text-white hover:bg-white hover:text-black transition-all cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-20 items-center min-h-0">
              <nav className="flex flex-col justify-center h-full space-y-1 lg:space-y-2 overflow-hidden">
                {menuLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link 
                      to={link.path} 
                      className="group flex items-baseline gap-4 md:gap-6 py-3 md:py-5 border-b border-white/5 hover:border-white/20 transition-all"
                    >
                      <span className="text-zinc-700 font-mono text-xs md:text-xl group-hover:text-white transition-colors shrink-0">
                        {link.img}
                      </span>
                      <div className="flex-1">
                        <h4 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter group-hover:pl-4 transition-all duration-500 leading-none">
                          {link.name}
                        </h4>
                        <p className="text-[8px] md:text-[10px] text-zinc-500 tracking-[0.4em] uppercase mt-1 md:mt-2 font-bold">
                          {link.desc}
                        </p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 md:w-8 md:h-8 text-zinc-800 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all ml-auto shrink-0" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Sidebar Desktop Visual */}
              <div className="hidden lg:block relative h-full max-h-[65vh] bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 group self-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_white,transparent)] group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 z-20 space-y-4">
                  <div className="px-4 py-1 border border-white/20 rounded-full w-fit text-[10px] text-white tracking-widest uppercase bg-black/50 backdrop-blur-md">
                    Featured Asset
                  </div>
                  <h5 className="text-2xl lg:text-3xl font-bold text-white uppercase tracking-tighter">Carbon Series GTR</h5>
                  <Link to="/collection" className="text-white text-[10px] lg:text-xs inline-flex items-center gap-2 underline underline-offset-8 decoration-white/30 hover:decoration-white transition-all">
                    View Portfolio <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="h-16 md:h-20 shrink-0 flex items-center justify-between border-t border-white/5 mt-auto">
              <div className="flex gap-6 md:gap-8">
                <Instagram className="w-4 h-4 md:w-5 md:h-5 text-zinc-500 hover:text-white transition-colors cursor-pointer" />
                <Youtube className="w-4 h-4 md:w-5 md:h-5 text-zinc-500 hover:text-white transition-colors cursor-pointer" />
              </div>
              <p className="text-zinc-600 font-mono text-[7px] md:text-[9px] tracking-widest uppercase text-right">
                © 2026 LUXURY AUTOMOTIVE GROUP. ALL RIGHTS RESERVED.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}