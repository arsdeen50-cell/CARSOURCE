import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MoveRight, Layers } from "lucide-react";

/* ---------------- API ---------------- */

import { fetchSpatial } from "@/api/spatialApi";


/* ---------------- CONFIG ---------------- */

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

/* ================================================= */

export function ShowroomsPreview() {
  const [showrooms, setShowrooms] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetchSpatial().then((data) => {
      setShowrooms(data || []);
    });
  }, []);

  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden min-h-screen flex flex-col justify-center">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full">

        {/* ---------------- HEADER (UNCHANGED) ---------------- */}

        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 md:mb-24 gap-10">
          <div className="relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              className="absolute -top-4 left-0 h-[2px] bg-[#E33E33]"
            />
            <h2 className="font-black leading-none tracking-tight text-[clamp(3rem,8vw,5rem)]">
              SPATIAL <br />
              <span className="text-zinc-200">IDENTITY.</span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Layers size={14} /> Philosophy
            </p>
            <p className="text-zinc-600 leading-relaxed italic text-sm">
              "We don't build showrooms; we create environments where the future of mobility feels at home."
            </p>
          </div>
        </div>

        {/* ---------------- SHOWROOM CARDS ---------------- */}

        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[520px]">

          {showrooms.map((item, index) => (
            <motion.div
              key={item._id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              animate={{ flex: activeIndex === index ? 4 : 1 }}
              transition={{ type: "spring", stiffness: 250, damping: 30 }}
              className="relative overflow-hidden rounded-2xl cursor-pointer group min-h-[260px] sm:min-h-[320px] lg:min-h-full"
            >

              {/* IMAGE */}
              <motion.img
                src={buildImageUrl(item.image)}
                alt={item.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                  activeIndex === index
                    ? "scale-105"
                    : "scale-125 opacity-40 blur-sm grayscale"
                }`}
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 transition-colors duration-500 ${
                  activeIndex === index ? "bg-black/40" : "bg-white/80"
                }`}
              />

              {/* Vertical title desktop */}
              <AnimatePresence>
                {activeIndex !== index && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 hidden lg:flex items-center justify-center"
                  >
                    <span className="rotate-90 text-xl font-black uppercase tracking-tight text-black whitespace-nowrap">
                      {item.title}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* MOBILE ACTIVE */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between lg:hidden">
                <div className="flex justify-between items-start">
                  <span className="bg-[#E33E33] text-white font-mono text-xs px-3 py-1 rounded-full">
                    HUB_{index + 1}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white">
                    <ArrowRight />
                  </div>
                </div>

                <div className="text-white">
                  <h4 className="font-black tracking-tight text-[clamp(1.8rem,4vw,3rem)] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-white/70 uppercase tracking-widest text-xs flex items-center gap-2">
                    <MoveRight size={14} /> {item.shortLine}
                  </p>
                </div>
              </div>

              {/* DESKTOP ACTIVE */}
              <div
                className={`absolute inset-0 p-6 sm:p-8 md:p-10 hidden lg:flex flex-col justify-between transition-all duration-500 ${
                  activeIndex === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="bg-[#E33E33] text-white font-mono text-xs px-3 py-1 rounded-full">
                    HUB_{index + 1}
                  </span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/30 flex items-center justify-center text-white">
                    <ArrowRight className="transition-transform group-hover:-rotate-45" />
                  </div>
                </div>

                <div className="text-white">
                  <h4 className="font-black tracking-tight text-[clamp(1.8rem,4vw,3rem)] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-white/70 uppercase tracking-widest text-xs flex items-center gap-2">
                    <MoveRight size={14} /> {item.shortLine}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* PROGRESS */}
        <div className="mt-10 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex gap-2">
            {showrooms.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${
                  activeIndex === i ? "w-14 bg-black" : "w-4 bg-zinc-200"
                }`}
              />
            ))}
          </div>

          <div className="text-zinc-300 font-mono text-xs tracking-widest">
            PHASE_01 // NETWORK_EXPLORATION
          </div>
        </div>

      </div>
    </section>
  );
}
