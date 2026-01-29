import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import exoticVideo from "/src/assets/cars/vdo.webm";

export function About() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-screen bg-white text-zinc-900 overflow-hidden font-sans border-b border-zinc-100">
      
      {/* BACKGROUND WATERMARK */}
      <div className="absolute top-20 left-10 pointer-events-none select-none opacity-[0.03]">
        <h2 className="text-[18rem] font-black leading-none">DRIVEN.</h2>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-20 lg:py-0 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: VIDEO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative group"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[70vh] rounded-3xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)]">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover grayscale brightness-105 hover:grayscale-0 transition-all duration-1000 ease-in-out"
              >
                <source src={exoticVideo} type="video/webm" />
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent" />
            </div>
          </motion.div>

          {/* RIGHT: CONTENT */}
          <div className="lg:col-span-5 flex flex-col space-y-10 lg:pl-10">
            <div className="space-y-4">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="inline-block text-[11px] font-black uppercase tracking-[0.5em] text-zinc-300"
              >
                Precision Curated
              </motion.span>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="text-6xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase"
              >
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-400 to-zinc-900 italic">
                  Obsession
                </span>
                <br />
                On Wheels.
              </motion.h1>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-zinc-500 text-lg leading-relaxed max-w-md"
            >
              We source rare machines for people who don’t browse — they acquire.
              Every car is vetted, documented, and engineered perfection waiting
              for the right driver to claim it.
            </motion.p>

            {/* CTA */}
            <motion.button
              onClick={() => navigate("/about")}
              whileHover={{ scale: 1.02, x: 6 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-6 bg-zinc-900 text-white pl-10 pr-4 py-4 rounded-full transition-all hover:bg-black"
            >
              <span className="text-xs font-bold uppercase tracking-widest">
                Explore the Collection
              </span>

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-all">
                <ArrowRight size={18} />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
