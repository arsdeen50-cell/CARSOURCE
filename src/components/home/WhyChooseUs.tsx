import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Zap, Gauge } from "lucide-react";

/* ---------------- API ---------------- */

import { getTechnicalItems } from "@/api/technicalApi";

/* ---------------- CONFIG ---------------- */

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.carsource.in";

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
      <div className="max-w-[1400px] mx-auto px-6 pt-24 md:pt-32 pb-10">
        <span className="text-zinc-400 font-mono text-xs font-bold tracking-[0.4em] uppercase">
          Core Services
        </span>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-zinc-900 leading-none mt-4">
          Technical <br />
          <span className="text-zinc-200 italic font-light">
            Excellence.
          </span>
        </h2>
      </div>

      {/* ---------- Cards ---------- */}
      <div className="relative max-w-[1400px] mx-auto px-6 pb-32 md:pb-40">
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

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (total - index) * 0.05]
  );

  const Icon =
    iconMap[service.icon] || ShieldCheck;

  return (
    <div
      ref={container}
      className="h-auto md:h-screen flex items-center justify-center md:sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(10% + ${index * 40}px)`,
        }}
        className="relative w-full h-[70vh] md:h-[70vh] bg-white rounded-[3rem] overflow-hidden border border-zinc-100 flex flex-col md:flex-row shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)]"
      >

        {/* ---------- LEFT ---------- */}
        <div className="md:w-1/2 p-10 md:p-14 lg:p-20 flex flex-col justify-between bg-white z-10">
          <div className="space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                <Icon size={24} />
              </div>

              <span className="text-zinc-200 font-black text-4xl">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div>
              {/* TAGLINE fallback */}
              <p className="text-zinc-400 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
                {service.tagline || "TECH_PROTOCOL"}
              </p>

              {/* FIXED TITLE */}
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-black uppercase leading-[0.8] text-zinc-900 mt-3">
                {service.heading}
              </h3>
            </div>

            {/* FIXED DESCRIPTION */}
            <p className="text-zinc-500 text-base md:text-lg max-w-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        {/* ---------- RIGHT IMAGE ---------- */}
        <div className="relative md:w-1/2 h-full overflow-hidden bg-zinc-100">

          {service.images?.[0] && (
            <motion.img
              initial={{ scale: 1.2 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={buildImageUrl(service.images[0])}
              alt={service.heading}
              className="w-full h-full object-cover grayscale brightness-110 hover:grayscale-0 transition-all duration-1000"
            />
          )}

          <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 opacity-10">
            <div className="w-20 md:w-24 h-20 md:h-24 border border-zinc-900 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest rotate-45">
                Exotic
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
