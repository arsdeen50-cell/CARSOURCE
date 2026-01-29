import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Zap, Clock, Settings, Award, 
  CheckCircle2, Gem, Wrench, Search, History, Gauge 
} from "lucide-react";

// IMPORTANT: Move your image to your project folder 
// and import it like this, or use the path relative to your public folder.
// import infoCar from "./assets/cars/info.png"; 

const carFeatures = [
  {
    title: "Premium Sedan",
    // Replace with your actual relative path or imported variable
    image: "/src/assets/cars/info.png", 
    specs: [
      { label: "150+ Point Inspection", icon: Search, pos: "top-left" },
      { label: "Non-Accidental", icon: ShieldCheck, pos: "mid-left" },
      { label: "Vehicle History", icon: History, pos: "bottom-left" },
      { label: "Used Car Warranty", icon: Award, pos: "top-right" },
      { label: "Non-Meter Tempered", icon: Gauge, pos: "mid-right" },
      { label: "Maintenance Packages", icon: Settings, pos: "bottom-right" },
    ]
  }
];

export function CarInfo() {
  const [index, setIndex] = useState(0);
  const current = carFeatures[index];

  const getPosClass = (pos) => {
    const positions = {
      "top-left": "top-[5%] left-[-15%] lg:left-[2%]",
      "mid-left": "top-[40%] left-[-20%] lg:left-[-5%]",
      "bottom-left": "bottom-[5%] left-[-15%] lg:left-[2%]",
      "top-right": "top-[5%] right-[-15%] lg:right-[2%]",
      "mid-right": "top-[40%] right-[-20%] lg:right-[-5%]",
      "bottom-right": "bottom-[5%] right-[-15%] lg:right-[2%]",
    };
    return positions[pos];
  };

  return (
    <section className="bg-slate-50 py-20 px-4 overflow-hidden min-h-screen flex flex-col justify-center font-sans">
      <div className="max-w-6xl mx-auto w-full relative">
        
        {/* Header */}
        <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-blue-600 font-bold tracking-widest uppercase text-sm"
            >
              Inspection Report
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase italic leading-none mt-2">
              {current.title}
            </h2>
        </div>

        {/* Layout Container */}
        <div className="relative h-[600px] flex items-center justify-center">
          
          {/* Scanning Effect Overlay */}
          <motion.div 
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 -translate-x-1/2 w-[350px] md:w-[500px] h-[2px] bg-blue-400/30 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-20 pointer-events-none"
          />

          {/* Central Image */}
          <div className="relative z-10 w-full max-w-[320px] md:max-w-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative"
              >
                <img
                  src={current.image}
                  alt="Car Inspection"
                  className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.2)] object-contain"
                  onError={(e) => {
                    e.target.src = "https://pngimg.com/uploads/mercedes/mercedes_PNG80135.png"; // Fallback
                    console.error("Local path failed, using fallback.");
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Feature Nodes */}
          {current.specs.map((spec, i) => (
            <motion.div
              key={spec.label + index}
              initial={{ opacity: 0, x: spec.pos.includes('left') ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`absolute hidden md:flex items-center gap-6 z-20 ${getPosClass(spec.pos)}`}
            >
              {spec.pos.includes('left') ? (
                <>
                  <div className="text-right">
                    <p className="font-bold text-slate-800 text-lg leading-tight">{spec.label}</p>
                    <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Verified</span>
                  </div>
                  <FeatureIcon icon={spec.icon} />
                </>
              ) : (
                <>
                  <FeatureIcon icon={spec.icon} />
                  <div className="text-left">
                    <p className="font-bold text-slate-800 text-lg leading-tight">{spec.label}</p>
                    <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Verified</span>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FeatureIcon = ({ icon: Icon }) => (
  <div className="relative group cursor-pointer">
    {/* Decorative rotating dashed border */}
    <div className="absolute inset-[-8px] border-2 border-dashed border-slate-200 rounded-full animate-[spin_15s_linear_infinite] group-hover:border-blue-400 group-hover:scale-110 transition-all duration-500" />
    
    <div className="relative p-4 bg-white shadow-xl rounded-full text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 border border-slate-100">
      <Icon size={26} strokeWidth={1.5} />
    </div>
  </div>
);