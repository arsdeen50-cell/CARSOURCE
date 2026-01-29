"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Wrench,
  Sparkles,
  Settings,
  ArrowRight,
  Cpu,
  ShieldCheck,
} from "lucide-react";

import { Layout } from "@/components/layout/Layout";
import { useEffect, useState } from "react";

import { getAllServices } from "@/api/serviceApi";

/* ---------------- CONFIG ---------------- */

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

const iconMap: any = {
  wrench: Wrench,
  sparkle: Sparkles,
  settings: Settings,
};

export default function Services() {
  const [protocols, setProtocols] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllServices()
      .then((data) => {
        setProtocols(data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <main className="min-h-screen bg-white transition-colors duration-500">

        {/* ---------------- HEADER (UNCHANGED) ---------------- */}

        <header className="relative pt-32 pb-24 overflow-hidden bg-[#050505]">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 45%, rgba(0,0,0,1) 85%, #050505 100%)",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12)_0%,_transparent_70%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
          </div>

          <div className="container-luxury relative z-10">
            <div className="flex flex-col md:flex-row gap-12 items-end border-b border-white/10 pb-16">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-3 text-orange-600">
                  <Cpu className="w-5 h-5 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em]">
                    Service_Grid // Active
                  </span>
                </div>

                <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] text-white drop-shadow-[0_0_50px_rgba(0,0,0,1)]">
                  Tech <br />
                  <span className="text-zinc-900 [text-shadow:_-1px_-1px_0_#3f3f46,_1px_-1px_0_#3f3f46,_-1px_1px_0_#3f3f46,_1px_1px_0_#3f3f46]">
                    Solutions
                  </span>
                </h1>
              </div>

              <div className="max-w-xs text-right hidden md:block">
                <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest leading-relaxed">
                  CarSource Maintenance Node: Certified engineering protocols
                  for luxury asset preservation and performance optimization.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* ---------------- BODY ---------------- */}

        <div className="bg-white text-zinc-950 pb-24">
          <section className="container-luxury pt-24">
            <div className="space-y-48">

              {loading && (
                <p className="text-center text-zinc-400 uppercase text-xs">
                  Loading services...
                </p>
              )}

              {!loading &&
                protocols.map((protocol, index) => {
                  const Icon = iconMap[protocol.icon] || Cpu;

                  return (
                    <motion.div
                      key={protocol._id}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      viewport={{ once: true }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
                    >
                      {/* ---------- IMAGE BOX ---------- */}
                      <div
                        className={`lg:col-span-5 relative group ${
                          index % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <div className="aspect-square bg-zinc-50 border border-zinc-100 flex items-center justify-center overflow-hidden relative shadow-inner">

                          {/* grid overlay */}
                          <div
                            className="absolute inset-0 opacity-[0.05] pointer-events-none"
                            style={{
                              backgroundImage:
                                "radial-gradient(#18181b 1px, transparent 1px)",
                              backgroundSize: "32px 32px",
                            }}
                          />

                          {/* 🔥 IMAGE OR ICON */}
                          {protocol.images?.[0] ? (
                            <img
                              src={buildImageUrl(protocol.images[0])}
                              alt={protocol.title}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          ) : (
                            <Icon className="w-32 h-32 text-zinc-200 group-hover:text-orange-600/20 group-hover:scale-110 transition-all duration-700" />
                          )}

                          {/* markers */}
                          <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-zinc-200 group-hover:border-orange-600 transition-colors" />
                          <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-zinc-200 group-hover:border-orange-600 transition-colors" />

                          <div className="absolute top-6 right-6">
                            <span className="text-[8px] font-mono text-zinc-300 font-bold tracking-[0.2em]">
                              0{index + 1}_X_AXIS
                            </span>
                          </div>

                          <div className="absolute bottom-8 left-8">
                            <span className="text-[9px] font-mono text-zinc-400 font-black uppercase tracking-widest">
                              P_{protocol.id || index + 1}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* ---------- DATA COLUMN ---------- */}
                      <div
                        className={`lg:col-span-7 space-y-10 ${
                          index % 2 === 1
                            ? "lg:order-1 lg:text-right lg:items-end"
                            : ""
                        }`}
                      >
                        <div
                          className={`flex flex-col ${
                            index % 2 === 1 ? "lg:items-end" : ""
                          }`}
                        >
                          <span className="text-orange-600 text-[10px] font-black tracking-[0.4em] mb-3 uppercase">
                            {protocol.tag}
                          </span>

                          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-zinc-900 leading-none">
                            {protocol.title}
                          </h2>
                        </div>

                        <p className="text-zinc-500 text-base md:text-lg leading-relaxed max-w-xl uppercase font-semibold">
                          {protocol.description}
                        </p>

                        <div
                          className={`grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 ${
                            index % 2 === 1 ? "lg:justify-end" : ""
                          }`}
                        >
                          {protocol.features?.map(
                            (feature: string) => (
                              <div
                                key={feature}
                                className={`flex items-center gap-4 group ${
                                  index % 2 === 1
                                    ? "lg:flex-row-reverse"
                                    : ""
                                }`}
                              >
                                <div className="w-1.5 h-1.5 bg-zinc-100 group-hover:bg-orange-600 transition-colors" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900 transition-colors">
                                  {feature}
                                </span>
                              </div>
                            )
                          )}
                        </div>

                        <div className="pt-10">
                          <Link to="/contact">
                            <button className="group relative bg-zinc-900 text-white px-12 py-6 font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-4 hover:bg-orange-600 transition-all shadow-xl shadow-zinc-200 hover:shadow-orange-600/20">
                              Initiate_Protocol
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </section>

          {/* ---------- CUSTOM SECTION ---------- */}

          <section className="mt-48 border-t border-zinc-100 py-32 bg-zinc-50/50">
            <div className="container-luxury text-center space-y-8">
              <div className="flex justify-center">
                <ShieldCheck className="w-16 h-16 text-zinc-200" />
              </div>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-zinc-900">
                Custom{" "}
                <span className="text-orange-600">
                  Engineering
                </span>
              </h2>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
