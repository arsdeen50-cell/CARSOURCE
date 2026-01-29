"use client";

import { motion } from "framer-motion";
import { Timer, ArrowRight, ShieldCheck, Zap, Navigation, Plus, Target, HardDrive } from "lucide-react";
import { Layout } from "@/components/layout/Layout";

export default function PriorityPlusSovereign() {
  return (
    <Layout>
      <main className="min-h-screen bg-white">
        
        {/* 1. THE ARCHITECTURAL BLACK HEADER */}
   <header className="relative pt-32 pb-40 overflow-hidden bg-[#050505]">
  
  {/* 1. Background Layer: High-Intensity Mixed Radiant */}
  <div className="absolute inset-0 z-0">
    
    {/* Core White Blast: Higher opacity and wider center spread */}
    <div 
      className="absolute inset-0"
      style={{
        background: "radial-gradient(circle at center, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 40%, rgba(0,0,0,1) 80%, #050505 100%)"
      }}
    />

    {/* Secondary Diffused Glow: Adds more "air" and whiteness to the overall mix */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_0%,_transparent_60%)]" />
    
    {/* Linear Depth Overlay: Keeps the edges cinematic */}
    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
  </div>

  {/* 2. Content Layer */}
  <div className="container-luxury relative z-10 flex flex-col md:flex-row justify-between items-start">
    
    {/* Left Side: Identity & Main Title */}
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-center gap-4">
        {/* Strictly Orange Accent */}
        <div className="h-[2.5px] w-14 bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)]" />
        <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">
          Network_Bypass // Elite_Tier
        </span>
      </div>
      
      {/* Heading: White Font with Heavy Contrast Shadow.
          The shadow is now "Blacker" to fight the "Whiter" background.
      */}
      <h1 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] text-white drop-shadow-[0_0_40px_rgba(0,0,0,0.9)]">
        Priority <br /> 
        <span className="text-orange-600 drop-shadow-[0_0_20px_rgba(234,88,12,0.3)]">Plus_</span>
      </h1>
    </div>
    
    {/* Right Side: Protocol Activation Box */}
    <div className="mt-12 md:mt-0 flex flex-col gap-6 items-end">
       <div className="p-8 border border-white/20 bg-white/[0.05] backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">
            Protocol_Activation
          </p>
          <p className="text-3xl font-black text-white uppercase tracking-tighter">
            Paid_Priority
          </p>
       </div>
       
       <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest text-right max-w-[220px] leading-relaxed">
          Restricted to verified HNIs and Executive nodes.
       </p>
    </div>

  </div>

  {/* 3. Background Ghost Text (P+) */}
  <div className="absolute bottom-0 right-0 opacity-[0.08] pointer-events-none translate-y-1/2">
     <span className="text-[28rem] font-black text-white leading-none select-none italic">P+</span>
  </div>
</header>
        {/* 2. THE HIGH-PRECISION WHITE BODY */}
        <div className="bg-white text-zinc-950 relative">
          
          {/* THE MANIFESTO (Staggered Layout) */}
          <section className="container-luxury py-32 border-b border-zinc-50">
            <div className="flex flex-col md:flex-row gap-20">
              <div className="md:w-1/2 space-y-10">
                <span className="text-[11px] font-black text-[#E33E33] uppercase tracking-[0.4em]">Core_Message</span>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight text-zinc-900">
                  This is not an offer. <br />
                  This is not a scheme. <br />
                  <span className="text-zinc-300 italic">This is priority access.</span>
                </h2>
              </div>
              <div className="md:w-1/2 flex items-end">
                <p className="text-zinc-500 font-bold uppercase tracking-tight leading-relaxed text-lg border-l-4 border-zinc-900 pl-8 py-2">
                  CarSource Priority Plus is an elite, paid priority program for clients who demand 
                  <span className="text-zinc-900"> speed, certainty, and exclusivity </span> in car buying.
                </p>
              </div>
            </div>
          </section>

          {/* THE PROMISE BLOCK (Data-Driven) */}
          <section className="container-luxury py-32 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 bg-[#0a0a0a] p-12 text-white flex flex-col justify-between aspect-square lg:aspect-auto">
              <div>
                <Timer className="w-10 h-10 text-[#E33E33] mb-6" />
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">The_Promise</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
                  Any unregistered car, any brand or model.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-7xl font-black uppercase tracking-tighter italic text-[#E33E33]">30—60</p>
                <p className="text-xl font-black uppercase tracking-widest text-white">Hours_Cycle</p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 p-4">
              <div className="space-y-8">
                 <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-300">Fulfillment_Methods</h4>
                 <div className="space-y-12">
                   <div className="group space-y-4">
                      <div className="flex items-center gap-4 text-zinc-900">
                        <Navigation className="w-5 h-5 group-hover:text-[#E33E33] transition-colors" />
                        <span className="text-xl font-black uppercase tracking-tighter">Doorstep Delivery</span>
                      </div>
                      <p className="text-zinc-400 text-xs uppercase tracking-widest font-bold">Secure Enclosed Transit</p>
                   </div>
                   <div className="group space-y-4">
                      <div className="flex items-center gap-4 text-zinc-900">
                        <HardDrive className="w-5 h-5 group-hover:text-[#E33E33] transition-colors" />
                        <span className="text-xl font-black uppercase tracking-tighter">Showroom Handover</span>
                      </div>
                      <p className="text-zinc-400 text-xs uppercase tracking-widest font-bold">Priority Hub Node Clearance</p>
                   </div>
                 </div>
              </div>

              <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-zinc-100 pt-12 md:pt-0 md:pl-12">
                 <div className="space-y-6">
                   <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-300">Target_Audience</h4>
                   <ul className="space-y-4">
                     {["HNIs", "Business Owners", "Executives", "Time-Value Buyers"].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-zinc-900">
                         <Plus className="w-3 h-3 text-[#E33E33]" />
                         {item}
                       </li>
                     ))}
                   </ul>
                 </div>
                 <button className="w-full bg-zinc-900 text-white py-6 flex items-center justify-between px-8 font-black uppercase tracking-widest text-[10px] hover:bg-[#E33E33] transition-all group mt-12">
                   Request Access <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                 </button>
              </div>
            </div>
          </section>

          {/* FINAL PRICING STATEMENT */}
          <section className="bg-zinc-50 py-24 border-y border-zinc-100">
            <div className="container-luxury flex flex-col md:flex-row justify-between items-center gap-8">
               <div className="flex items-center gap-6">
                  <Target className="w-10 h-10 text-zinc-200" />
                  <p className="text-2xl font-black uppercase tracking-tighter text-zinc-900">Additional premium charge applicable for Priority Plus access.</p>
               </div>
               <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Auth_Token: #P7700</div>
            </div>
          </section>

          {/* GHOST FOOTER */}
          <div className="relative h-48 overflow-hidden pointer-events-none opacity-[0.01] select-none bg-white">
            <h2 className="text-[30rem] font-black tracking-tighter uppercase whitespace-nowrap text-zinc-900 absolute -bottom-40 left-1/2 -translate-x-1/2">
              PLUS
            </h2>
          </div>
        </div>
      </main>
    </Layout>
  );
}