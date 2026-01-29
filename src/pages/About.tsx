"use client";

import { motion } from "framer-motion";
import { Award, Users, Car, Calendar, Target, Eye, Activity } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
// Assuming heroBg is handled via your assets folder
import heroBg from "../assets/hero-bg.jpg";

const stats = [
  { label: "ASSETS_DELIVERED", value: "500+", icon: Car },
  { label: "CLIENT_NETWORK", value: "10k+", icon: Users },
  { label: "MARKET_PRESENCE", value: "15Y", icon: Calendar },
  { label: "VALIDATED_AWARDS", value: "50+", icon: Award },
];

export default function About() {
  return (
    <Layout>
      <main className="min-h-screen bg-white overflow-hidden">
        
        {/* 1. MIXED IDENTITY HERO (Black to White Blend) */}
    <header className="relative overflow-hidden pt-32 pb-10 bg-[#050505]">
  {/* BACKGROUND MIX — SCREENSHOT STYLE */}
  <div className="absolute inset-0 z-0">
    {/* 1. Base Radial Gradient (The Depth) */}
    <div 
      className="absolute inset-0"
      style={{
        background: "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, rgba(17,17,17,1) 60%, rgba(5,5,5,1) 100%)"
      }}
    />

    {/* 2. Center Glow (The Intensity) */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.28)_0%,_rgba(255,255,255,0.18)_30%,_rgba(0,0,0,0.9)_70%)]" />

    {/* 3. Edge Vignette (The Focus) */}
    <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-70" />
  </div>

  {/* CONTENT */}
  <section className="container-luxury relative z-10">
    <div className="flex flex-col md:flex-row gap-12 items-end border-b border-white/10 pb-16">

      {/* LEFT: Identity Branding */}
      <div className="flex-1 space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-12 h-[1px] bg-orange-600" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600">
            Identity Protocol // 09
          </span>
        </div>

        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] text-white">
          Beyond <br />
          <span className="text-zinc-950 [text-shadow:_-1px_-1px_0_#52525b,_1px_-1px_0_#52525b,_-1px_1px_0_#52525b,_1px_1px_0_#52525b]">
            The Drive
          </span>
        </h1>
      </div>

      {/* RIGHT: Descriptive Meta */}
      <div className="max-w-md text-right pb-2">
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest leading-relaxed italic">
          CarSource India: A high-precision procurement network for the world's most
          discerning automotive collectors. Established in 2009.
        </p>
      </div>

    </div>
  </section>
</header>

        {/* 2. THE CHRONICLE (STORY) */}
        <div className="bg-white text-zinc-950">
          <section className="container-luxury py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black uppercase tracking-tighter">
                    The <span className="text-orange-600">Evolution</span>
                  </h2>
                  <div className="w-20 h-1.5 bg-zinc-900" />
                </div>
                <div className="space-y-6 text-zinc-500 text-base leading-relaxed font-semibold uppercase tracking-tight">
                  <p>
                    Born in the high-stakes environment of New Delhi in 2009, CarSource was 
                    founded on a singular technical principle: <span className="text-zinc-900 font-black italic">"Absolute Mechanical Transparency."</span>
                  </p>
                  <p>
                    What began as a boutique acquisition firm has scaled into a pan-India 
                    logistics and retail powerhouse. We don't just sell cars; we validate 
                    automotive legacies.
                  </p>
                </div>
              </div>
              
              <div className="lg:col-span-7">
                <div className="relative group overflow-hidden border-8 border-zinc-50 grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                  <div className="absolute inset-0 bg-zinc-900/10 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={heroBg} 
                    alt="System Node" 
                    className="w-full h-[500px] object-cover transform scale-110 group-hover:scale-100 transition-transform duration-[2000ms]"
                  />
                  <div className="absolute bottom-8 left-8 z-20">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white bg-zinc-900 px-4 py-2">
                        Hub Node: Mumbai BKC
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. CORE PHILOSOPHY */}
          <section className="bg-zinc-50 border-y border-zinc-100 py-32">
            <div className="container-luxury">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 shadow-2xl">
                <div className="bg-white p-16 space-y-8 group hover:bg-zinc-50 transition-colors">
                  <Target className="w-10 h-10 text-orange-600" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter">01. The Mission</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                    To democratize the elite supercar experience through rigorous 151-point technical 
                    validation, ensuring every asset delivered meets global mechanical standards.
                  </p>
                </div>
                <div className="bg-white p-16 space-y-8 group hover:bg-zinc-50 transition-colors">
                  <Eye className="w-10 h-10 text-orange-600" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter">02. The Vision</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                    Building the most sophisticated digital-to-physical automotive archive in the APAC 
                    region, setting the gold standard for luxury asset trade.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. PERFORMANCE DATA */}
          <section className="container-luxury py-32">
            <div className="flex items-center gap-4 mb-20">
              <Activity className="w-5 h-5 text-orange-600" />
              <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-zinc-400">
                System_Performance_Metrics.log
              </h2>
              <div className="h-px flex-grow bg-zinc-100" />
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-6 group"
                >
                  <div className="flex items-center gap-3">
                    <stat.icon className="w-5 h-5 text-zinc-200 group-hover:text-orange-600 transition-colors" />
                    <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">
                        {stat.label}
                    </span>
                  </div>
                  <div className="text-6xl md:text-7xl font-black tracking-tighter text-zinc-900">
                    {stat.value}
                  </div>
                  <div className="h-1.5 w-12 bg-zinc-900 group-hover:bg-orange-600 transition-all" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* 5. GHOST TEXT FOOTER */}
          <div className="relative h-64 overflow-hidden pointer-events-none opacity-[0.03] select-none bg-white">
            <h2 className="text-[25rem] font-black tracking-tighter uppercase whitespace-nowrap text-zinc-900 absolute -bottom-32 left-1/2 -translate-x-1/2">
              Luxury
            </h2>
          </div>
        </div>
      </main>
    </Layout>
  );
}