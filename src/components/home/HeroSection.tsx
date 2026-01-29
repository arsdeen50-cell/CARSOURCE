import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";

// Local Assets
import heroCar from "../../assets/hero.png";

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] md:h-screen md:min-h-[800px] flex flex-col items-center justify-start pt-24 md:pt-32 bg-white overflow-hidden">
      
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="container relative z-20 flex flex-col items-center text-center px-4 sm:px-6 md:px-10 mt-10 md:mt-14 md:-translate-y-20">

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white/70 text-[11px] md:text-xs font-light tracking-wide mb-6 md:mb-8"
        >
          The premier destination for World-Class Supercars
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white mb-8 md:mb-10"
        >
          <span className="font-bold">Luxury.</span>{" "}
          <span className="font-extralight text-white/80">
            Performance. Business. Excellence
          </span>
        </motion.h1>

        {/* Search + CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center gap-4 w-full max-w-3xl"
        >
          {/* Search */}
          <div className="relative flex-1 w-full group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-white transition-colors">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text" 
              placeholder="Search Your Dream Car Here..." 
              className="w-full bg-white/10 backdrop-blur-md border border-white/10 rounded-full py-4 px-14 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all text-xs tracking-wide"
            />
            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-white/30 cursor-pointer hover:text-white transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* CTA */}
          <Link 
            to="/collection"
            className="group flex items-center justify-between bg-white text-black rounded-full py-1 pr-1 pl-8 min-w-[220px] md:min-w-[240px] hover:bg-zinc-200 transition-all"
          >
            <span className="font-bold text-[11px] uppercase tracking-tighter">
              Discover Collection
            </span>
            <div className="bg-black rounded-full p-3 text-white transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Hero Car */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
        className="absolute top-1/2 -translate-y-1/2 md:bottom-0 md:top-auto md:translate-y-0 w-full max-w-[1100px] z-10 px-4"
      >
        <img
          src={heroCar}
          alt="Luxury Supercar"
          className="w-full h-auto object-contain scale-95 md:scale-100 pointer-events-none drop-shadow-[0_35px_35px_rgba(255,255,255,0.1)]"
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-32 bg-white/5 blur-[120px] rounded-[100%] -z-10" />
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 opacity-30">
        <div className="w-[26px] h-[44px] border-2 border-white rounded-full flex justify-center pt-2">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 bg-white rounded-full" 
          />
        </div>
      </div>

      {/* Radial Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_transparent_0%,_black_80%)] pointer-events-none z-10" />
    </section>
  );
}
