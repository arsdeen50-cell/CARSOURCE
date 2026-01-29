import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Clock, BadgeIndianRupee, Shield, Database, FileText, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { toast } from "@/hooks/use-toast";

const liquidationProtocols = [
  { icon: BadgeIndianRupee, label: "VALUATION_ENGINE", desc: "Real-time market data matching." },
  { icon: Clock, label: "LIQUIDITY_SPEED", desc: "Settlement within 24-48 business hours." },
  { icon: Shield, label: "LEGAL_CLEARANCE", desc: "Automated documentation & title transfer." },
];

const timeline = [
  { id: "01", tag: "SUBMISSION", detail: "Asset data entry" },
  { id: "02", tag: "EVALUATION", detail: "Technical appraisal" },
  { id: "03", tag: "INSPECTION", detail: "Physical validation" },
  { id: "04", tag: "SETTLEMENT", detail: "Fund disbursement" },
];

export default function SellYourCar() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: "", model: "", year: "", kms: "", name: "", phone: "", email: "", city: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.brand || !formData.model) {
        toast({ title: "DATA_ERROR", description: "Incomplete asset specifications.", variant: "destructive" });
        return;
      }
      setStep(2);
    } else {
      setStep(3);
      toast({ title: "PROTOCOL_INITIATED", description: "Asset logged in central archive." });
    }
  };

  return (
    <Layout>
      <main className="min-h-screen bg-white transition-colors duration-500">
        
        {/* 1. BLACK HEADER SECTION (Max Intensity White Radiant) */}
        <header className="relative pt-32 pb-20 overflow-hidden bg-[#050505]">
          
          {/* Background Layers: The High-Intensity "White in Center" Mix */}
          <div className="absolute inset-0 z-0">
            {/* Core White Spotlight */}
            <div 
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 45%, rgba(0,0,0,1) 85%, #050505 100%)"
              }}
            />
            {/* Secondary Diffused Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12)_0%,_transparent_70%)]" />
            {/* Linear Fade for Bottom Blend */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
          </div>

          <div className="container-luxury relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-12 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-orange-600" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-600">Asset Acquisition v2.0</span>
                </div>
                {/* White Font with Reinforced Shadow */}
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] text-white drop-shadow-[0_0_50px_rgba(0,0,0,1)]">
                  Liquidate <br /> 
                  <span className="text-transparent [text-shadow:_-1px_-1px_0_#3f3f46,_1px_-1px_0_#3f3f46,_-1px_1px_0_#3f3f46,_1px_1px_0_#3f3f46] opacity-40">
                    Your Asset
                  </span>
                </h1>
              </div>
              <p className="max-w-xs text-zinc-500 font-mono text-[10px] uppercase tracking-widest leading-relaxed text-right">
                Professional procurement for high-net-worth automotive portfolios. 
                Instant valuation. Secure transfer.
              </p>
            </div>
          </div>
        </header>

        {/* 2. WHITE BODY SECTION */}
        <div className="bg-white text-zinc-950 pb-24">
          
          {/* TECHNICAL SPECS (BENEFITS) */}
          <section className="container-luxury -mt-10 mb-32 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200 shadow-2xl">
              {liquidationProtocols.map((p, i) => (
                <div key={i} className="bg-white p-10 group hover:bg-zinc-50 transition-colors">
                  <p className="text-[9px] font-black text-orange-600 tracking-[0.3em] mb-4">SYSTEM_BENEFIT_{i+1}</p>
                  <div className="flex items-center gap-4 mb-4">
                    <p className="text-xl font-bold uppercase tracking-tighter text-zinc-900">{p.label}</p>
                  </div>
                  <p className="text-zinc-500 text-xs font-medium leading-relaxed uppercase tracking-wider">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* LIQUIDATION INTERFACE */}
          <section className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* LEFT: TIMELINE LOG */}
              <div className="lg:col-span-4 space-y-12">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-zinc-900 flex items-center gap-3">
                  <Database className="w-4 h-4 text-orange-600" /> Process_Log
                </h2>
                <div className="space-y-0">
                  {timeline.map((item, idx) => (
                    <div key={item.id} className="relative pl-12 pb-12 group">
                      {idx !== timeline.length - 1 && (
                        <div className="absolute left-[19px] top-8 w-[1px] h-full bg-zinc-100 group-hover:bg-orange-600/20 transition-colors" />
                      )}
                      <div className={`absolute left-0 top-0 w-10 h-10 border ${step > idx + 1 ? 'bg-orange-600 border-orange-600' : 'bg-white border-zinc-200'} flex items-center justify-center transition-all z-10`}>
                        {step > idx + 1 ? <CheckCircle className="w-4 h-4 text-white" /> : <span className="text-[10px] font-bold text-zinc-900">{item.id}</span>}
                      </div>
                      <div className="pt-1">
                        <p className={`text-xs font-black tracking-widest mb-1 ${step === idx + 1 ? 'text-orange-600' : 'text-zinc-400'}`}>
                          {item.tag}
                        </p>
                        <p className="text-[10px] font-bold text-zinc-300 uppercase italic">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: DATA ENTRY TERMINAL */}
              <div className="lg:col-span-8">
                <div className="bg-zinc-50 border border-zinc-100 p-8 md:p-12 relative overflow-hidden shadow-sm">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                    <FileText className="w-32 h-32" />
                  </div>

                  <AnimatePresence mode="wait">
                    {step < 3 ? (
                      <motion.div 
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10 relative z-10"
                      >
                        <div className="flex items-center gap-4 mb-8">
                          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Step_0{step}</span>
                          <div className="h-[1px] flex-1 bg-zinc-200" />
                          <span className="text-[10px] font-mono text-orange-600">AWAITING_INPUT...</span>
                        </div>

                        {step === 1 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {['brand', 'model', 'year', 'kms'].map((field) => (
                              <div key={field} className="space-y-2 group">
                                <label className="text-[9px] font-black uppercase text-zinc-400 tracking-[0.2em] group-focus-within:text-orange-600 transition-colors">Asset_{field}</label>
                                <input
                                  type="text"
                                  name={field}
                                  placeholder={`ENTER ${field.toUpperCase()}`}
                                  onChange={handleChange}
                                  className="w-full bg-transparent border-b border-zinc-200 py-3 focus:outline-none focus:border-orange-600 uppercase font-bold text-sm tracking-tight text-zinc-900 placeholder:text-zinc-200 transition-colors"
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {['name', 'phone', 'email', 'city'].map((field) => (
                              <div key={field} className="space-y-2 group">
                                <label className="text-[9px] font-black uppercase text-zinc-400 tracking-[0.2em] group-focus-within:text-orange-600">Operator_{field}</label>
                                <input
                                  type="text"
                                  name={field}
                                  placeholder={`IDENTIFY ${field.toUpperCase()}`}
                                  onChange={handleChange}
                                  className="w-full bg-transparent border-b border-zinc-200 py-3 focus:outline-none focus:border-orange-600 uppercase font-bold text-sm tracking-tight text-zinc-900 placeholder:text-zinc-200 transition-colors"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="pt-8 flex items-center gap-6">
                          {step === 2 && (
                            <button onClick={() => setStep(1)} className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900">
                              [ Go_Back ]
                            </button>
                          )}
                          <button 
                            onClick={handleNext}
                            className="flex-1 md:flex-none md:w-64 bg-zinc-900 hover:bg-orange-600 text-white py-5 font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3"
                          >
                            {step === 1 ? "Next_Protocol" : "Commit_Asset"} <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white">
                        <div className="w-16 h-16 bg-orange-600/5 border border-orange-600 flex items-center justify-center mx-auto mb-8">
                          <Zap className="w-6 h-6 text-orange-600 animate-pulse" />
                        </div>
                        <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 text-zinc-900">Protocol Initiated</h3>
                        <p className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.2em] max-w-xs mx-auto mb-10">
                          Asset logged under reference #CS-{Math.floor(Math.random()*90000) + 10000}.
                          Valuation uplink expected in &lt; 2 hours.
                        </p>
                        <button 
                          onClick={() => setStep(1)}
                          className="text-[10px] font-black uppercase tracking-widest border border-zinc-200 px-8 py-4 hover:bg-zinc-900 hover:text-white transition-all text-zinc-900"
                        >
                          New_Liquidation
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}