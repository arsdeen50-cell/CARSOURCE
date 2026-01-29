import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/cars";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-zinc-50 text-zinc-900 py-32 overflow-hidden relative border-t border-zinc-200">
      {/* Decorative Background Text - Subtle Light Gray */}
      <div className="absolute top-10 right-0 select-none pointer-events-none opacity-[0.04]">
        <span className="text-[15rem] font-black uppercase leading-none text-zinc-900">
          Reviews
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: Branding - High Contrast on Light */}
          <div className="lg:col-span-4 space-y-12">
            <div className="space-y-6">
              <h2 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] uppercase">
                Client <br /> <span className="text-zinc-300 italic">Stories</span>
              </h2>
              <div className="h-1.5 w-20 bg-zinc-900" />
              <p className="text-zinc-500 text-lg font-medium max-w-xs leading-snug">
                Join the exclusive circle of collectors who have elevated their journey with us.
              </p>
            </div>

            {/* Technical Index */}
            <div className="pt-10 border-t border-zinc-200">
              <div className="text-5xl font-black tracking-tighter text-zinc-900">
                0{currentIndex + 1} <span className="text-xl text-zinc-300">/ 0{testimonials.length}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Testimonial Box - Inverted to Dark for "Premium" focus */}
          <div className="lg:col-span-8 relative">
            <div className="bg-zinc-900 text-white p-12 md:p-20 relative min-h-[500px] flex flex-col justify-between shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] rounded-2xl">
              
              {/* Subtle Quote Icon */}
              <Quote className="w-24 h-24 text-white opacity-5 absolute top-10 right-10 -scale-x-100" />

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <p className="text-3xl md:text-4xl font-light italic tracking-tight leading-tight mb-12">
                      "{testimonials[currentIndex].content}"
                    </p>
                    
                    <div>
                      <h4 className="text-xl font-black uppercase tracking-widest text-white">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-zinc-500 font-bold uppercase text-xs tracking-[0.3em] mt-2">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation - Minimalist Ghost Style */}
              <div className="flex gap-4 mt-12 pt-12 border-t border-white/10">
                <button
                  onClick={prev}
                  className="w-14 h-14 flex items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-14 h-14 flex items-center justify-center rounded-full bg-white text-black hover:bg-zinc-200 transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Design Element: Accent Circle behind card */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-zinc-200 rounded-full -z-10 opacity-50 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}