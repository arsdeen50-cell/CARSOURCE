import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Globe, Navigation, Activity, Database } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { showrooms } from "@/data/cars";

export default function Showrooms() {
  return (
    <Layout>
      <main className="min-h-screen bg-white transition-colors duration-500">
        
        {/* 1. BLACK HEADER SECTION (Max Intensity White Radiant) */}
        <header className="relative pt-32 pb-24 overflow-hidden bg-[#050505]">
          
          {/* Background Layers: High-Intensity White Spotlight */}
          <div className="absolute inset-0 z-0">
            {/* Core White Spotlight */}
            <div 
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 45%, rgba(0,0,0,1) 85%, #050505 100%)"
              }}
            />
            {/* Secondary Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12)_0%,_transparent_70%)]" />
            {/* Linear Fade */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
          </div>

          <div className="container-luxury relative z-10">
            <div className="border-l-4 border-orange-600 pl-8 py-4 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-orange-600 mb-2">
                <Globe className="w-4 h-4 animate-spin-slow" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em]">Global_Distribution_Network</span>
              </div>
              {/* White Heading with shadow for legibility */}
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-[0_0_50px_rgba(0,0,0,1)]">
                Physical <br /> 
                <span className="text-transparent [text-shadow:_-1px_-1px_0_#3f3f46,_1px_-1px_0_#3f3f46,_-1px_1px_0_#3f3f46,_1px_1px_0_#3f3f46] opacity-40">
                  Nodes
                </span>
              </h1>
            </div>
          </div>
        </header>

        {/* 2. WHITE BODY SECTION */}
        <section className="bg-white text-zinc-950 pb-24">
          <div className="container-luxury -mt-10 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 shadow-2xl">
              {showrooms.map((showroom, index) => (
                <motion.div
                  key={showroom.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-10 group hover:bg-zinc-50 transition-all duration-500 relative overflow-hidden"
                >
                  {/* Background ID Watermark */}
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                    <span className="text-9xl font-black italic text-zinc-900">{index + 1}</span>
                  </div>

                  <div className="relative z-10">
                    {/* Status Header */}
                    <div className="flex justify-between items-start mb-10">
                      <div className="space-y-1">
                        <p className="text-orange-600 font-mono text-[10px] font-bold tracking-[0.3em] uppercase">
                          LOC_INDEX // {showroom.city}
                        </p>
                        <h3 className="text-4xl font-black uppercase tracking-tighter text-zinc-900">{showroom.city}</h3>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 border border-zinc-200 group-hover:border-orange-600/30 transition-colors bg-white">
                        <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse" />
                        <span className="text-[8px] font-black text-zinc-900 tracking-widest uppercase">Operational</span>
                      </div>
                    </div>

                    {/* Node Data Content */}
                    <div className="space-y-8">
                      <div className="flex gap-5">
                        <div className="w-12 h-12 border border-zinc-100 flex items-center justify-center shrink-0 group-hover:bg-zinc-900 group-hover:border-zinc-900 transition-all duration-500">
                          <MapPin className="w-5 h-5 text-zinc-300 group-hover:text-white" />
                        </div>
                        <p className="text-sm font-bold text-zinc-500 uppercase leading-snug max-w-[220px]">
                          {showroom.address}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-50">
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Voice_Link</label>
                          <a href={`tel:${showroom.phone}`} className="flex items-center gap-2 group/link">
                            <Phone className="w-3 h-3 text-orange-600" />
                            <span className="text-[11px] font-black tracking-widest text-zinc-900">{showroom.phone}</span>
                          </a>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Digital_Link</label>
                          <a href={`mailto:${showroom.email}`} className="flex items-center gap-2 group/link">
                            <Mail className="w-3 h-3 text-orange-600" />
                            <span className="text-[11px] font-black tracking-widest text-zinc-900">UPLINK_MAIL</span>
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-zinc-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Schedule: 10:00 - 20:00 IST</span>
                      </div>
                    </div>

                    {/* Action Terminal Bottom */}
                    <div className="mt-12 pt-8 border-t border-zinc-100 flex items-center justify-between">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(showroom.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-900 hover:text-orange-600 transition-all group/btn"
                      >
                        <Navigation className="w-4 h-4 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform" />
                        <span>Navigate_to_Node</span>
                      </a>
                      <Database className="w-4 h-4 text-zinc-100 group-hover:text-zinc-200 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. LOGISTICS STATUS BAR */}
        <footer className="bg-zinc-50 border-t border-zinc-100 py-10">
          <div className="container-luxury flex flex-wrap justify-between gap-8">
            {['NETWORK_SYNC: ONLINE', 'SECURITY_LEVEL: OMNI', 'NODES_DETECTED: 05', 'REGION: IN_WEST_NORTH'].map((stat) => (
              <div key={stat} className="flex items-center gap-3">
                <Activity className="w-3 h-3 text-orange-600" />
                <span className="text-[9px] font-mono font-bold tracking-[0.3em] text-zinc-400">
                  {stat}
                </span>
              </div>
            ))}
          </div>
        </footer>
      </main>
    </Layout>
  );
}