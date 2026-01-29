import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Zap, Gauge } from "lucide-react";

/* ---------------- API ---------------- */
import { getTechnicalItems } from "@/api/technicalApi";

/* ---------------- CONFIG ---------------- */
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

const iconMap: any = {
  shield: ShieldCheck,
  zap: Zap,
  gauge: Gauge,
};

/* ================================================= */

export function WhyChooseUs() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    getTechnicalItems().then((data) => {
      setServices(data || []);
    });
  }, []);

  return (
    <section className="bg-white">
      {/* ---------- HEADER ---------- */}
      <div className="max-w-[1400px] mx-auto px-6 pt-16 md:pt-32 pb-6 md:pb-10">
        <span className="text-zinc-400 font-mono text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
          Core Services
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-zinc-900 leading-[0.9] mt-4">
          Technical <br />
          <span className="text-zinc-300 italic font-light">
            Excellence.
          </span>
        </h2>
      </div>

      {/* ---------- Cards Container ---------- */}
      <div className="relative max-w-[1400px] mx-auto px-4 md:px-6 pb-20 md:pb-40 space-y-10 md:space-y-0">
        {services.map((service, index) => (
          <ServiceCard
            key={service._id}
            service={service}
            index={index}
            total={services.length}
          />
        ))}
      </div>
    </section>
  );
}

/* ================================================= */

function ServiceCard({ service, index, total }: any) {
  const container = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  // Subtle scale effect for the stacking feeling
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (total - index) * 0.025] // Reduced scale reduction for better mobile fit
  );

  const Icon = iconMap[service.icon] || ShieldCheck;

  return (
    <div
      ref={container}
      className="h-auto md:h-screen flex items-center justify-center sticky top-12 md:top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(5% + ${index * 25}px)`, // Adjusted spacing for mobile header stacking
        }}
        className="relative w-full min-h-[500px] md:h-[75vh] bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-zinc-100 flex flex-col md:flex-row shadow-[0_20px_50px_-10px_rgba(0,0,0,0.08)] md:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)]"
      >
        {/* ---------- LEFT CONTENT ---------- */}
        <div className="w-full md:w-1/2 p-8 md:p-14 lg:p-20 flex flex-col justify-between bg-white z-20 order-2 md:order-1">
          <div className="space-y-6 md:space-y-10">
            <div className="flex items-center justify-between md:justify-start gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                <Icon size={20} className="md:w-6 md:h-6" />
              </div>

              <span className="text-zinc-200 font-black text-3xl md:text-4xl">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-zinc-400 font-mono text-[9px] md:text-[10px] tracking-[0.4em] uppercase font-bold">
                {service.tagline || "TECH_PROTOCOL"}
              </p>

              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black uppercase leading-[1] md:leading-[0.8] text-zinc-900">
                {service.heading}
              </h3>
            </div>

            <p className="text-zinc-500 text-sm md:text-lg max-w-sm leading-relaxed">
              {service.description}
            </p>
          </div>
          
          {/* Subtle Mobile Decor */}
          {/* <div className="md:hidden pt-8 border-t border-zinc-50 mt-4">
            <button className="text-xs font-bold uppercase tracking-widest text-zinc-900">
              View Details →
            </button>
          </div> */}
        </div>

        {/* ---------- RIGHT IMAGE ---------- */}
        <div className="relative w-full md:w-1/2 h-64 md:h-full overflow-hidden bg-zinc-100 order-1 md:order-2">
          {service.images?.[0] && (
            <motion.img
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={buildImageUrl(service.images[0])}
              alt={service.heading}
              className="w-full h-full object-cover grayscale brightness-110 hover:grayscale-0 transition-all duration-1000"
            />
          )}

          {/* Image Overlay for Mobile (to blend image into text area if needed) */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent md:hidden" />

          <div className="absolute bottom-6 right-6 opacity-10 hidden sm:block">
            <div className="w-16 h-16 md:w-24 md:h-24 border border-zinc-900 rounded-full flex items-center justify-center">
              <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest rotate-45">
                Exotic
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}