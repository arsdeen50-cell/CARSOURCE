import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, ArrowUpRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="bg-white py-32 relative overflow-hidden border-t border-zinc-200">
      
      {/* Decorative Brand Text Background - Subtle Light Grey */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] whitespace-nowrap">
        <span className="text-[20rem] font-black uppercase tracking-tighter text-zinc-900">
          CAR SOURCES
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
          
          {/* Left: Bold Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] uppercase text-zinc-900 mb-8">
              Ready to find <br /> your <span className="text-zinc-300 italic font-light">dream car?</span>
            </h2>
            <p className="text-zinc-500 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
              Experience the pinnacle of automotive excellence. Our specialists are ready to curate 
              your next acquisition with absolute precision.
            </p>
          </motion.div>

          {/* Right: Sharp Action Buttons - Modern Architectural Style */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-0 w-full lg:w-auto shadow-2xl shadow-zinc-200"
          >
            {/* Primary Action - High Contrast Black */}
            <Link 
              to="/collection" 
              className="bg-zinc-900 text-white px-12 py-10 flex items-center justify-between gap-12 hover:bg-black transition-all group"
            >
              <span className="text-xl font-bold uppercase tracking-widest">The Collection</span>
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-zinc-400" />
            </Link>

            {/* Secondary Action - Clean White */}
            <a 
              href="tel:+919876543210" 
              className="bg-white text-zinc-900 px-12 py-10 flex items-center justify-between gap-12 hover:bg-zinc-50 transition-all group border-t sm:border-t-0 sm:border-l border-zinc-100"
            >
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
                <span className="text-xl font-bold uppercase tracking-widest">Consult Now</span>
              </div>
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Design Accent: Minimal geometric line */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-50/50 -skew-x-12 translate-x-1/2 -z-10" />
    </section>
  );
}