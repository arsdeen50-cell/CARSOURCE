import React, { useState, useEffect, useRef } from "react";

const API_URL = "https://carsource-backend.onrender.com/api/new-models";
const BASE_URL = "https://carsource-backend.onrender.com";

interface CarModel {
  _id: string;
  brandName: string;
  modelName: string;
  image: string;
  speed: string;
  system: string;
  acceleration: string;
}

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

export const MovingcarModel = () => {
  const [models, setModels] = useState<CarModel[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [exitingId, setExitingId] = useState<string | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  const prevActiveRef = useRef<string | null>(null);

  useEffect(() => {
    loadModels();
  }, []);

  const loadModels = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      const limited = data.slice(0, 3);

      setModels(limited);

      if (limited.length) setActiveId(limited[0]._id);
    } catch (err) {
      console.error("Failed to load models:", err);
    }
  };

  // ----------------------------------
  // ONE-WAY FLOW ONLY
  // ----------------------------------
  const handleModelChange = (id: string) => {
    if (id === activeId || locked) return;

    setLocked(true);

    prevActiveRef.current = activeId;

    setExitingId(activeId);
    setActiveId(id);

    setTimeout(() => {
      setResetId(prevActiveRef.current);
      setExitingId(null);

      setTimeout(() => {
        setResetId(null);
        setLocked(false);
      }, 40);
    }, 3000);
  };

  const activeModel = models.find((m) => m._id === activeId);

  if (!activeModel) return null;

  return (
    <div className="relative w-full min-h-screen md:h-screen bg-[#f4f4f4] overflow-hidden flex flex-col md:flex-row items-center justify-center md:justify-start p-6 md:p-0">

      {/* WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[25vw] md:text-[22vw] font-black text-black opacity-[0.03] select-none italic tracking-tighter">
          MAXI SPORT
        </h1>
      </div>

      {/* LEFT INFO */}
      <div className="relative z-40 w-full md:w-1/4 md:ml-16 mt-12 md:mt-0 text-center md:text-left">
        <div
          key={activeId}
          className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-right-10 duration-[2000ms]"
        >
          <div>
            <h3 className="text-orange-600 font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-2 md:mb-3">
              Advanced Performance
            </h3>

            <h2 className="text-zinc-900 text-5xl md:text-7xl font-black uppercase italic leading-[0.9] mb-4">
              {activeModel.modelName}
            </h2>

            <div className="h-1.5 w-20 md:w-24 bg-orange-600 mx-auto md:mx-0" />
          </div>

          <div className="flex flex-row md:flex-col justify-center md:justify-start gap-10">
            <div>
              <p className="text-zinc-400 text-[10px] uppercase font-bold tracking-widest">
                Smart Tech
              </p>
              <p className="text-zinc-900 font-black text-lg md:text-2xl italic">
                {activeModel.system}
              </p>
            </div>

            <div>
              <p className="text-zinc-400 text-[10px] uppercase font-bold tracking-widest">
                Top Speed
              </p>
              <p className="text-zinc-900 font-black text-lg md:text-2xl italic">
                {activeModel.speed}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDER */}
      <div className="relative flex-1 w-full h-[50vh] md:h-full flex items-center justify-center py-10">
        {models.map((m) => {
          const isActive = activeId === m._id;
          const isExiting = exitingId === m._id;
          const isResetting = resetId === m._id;

          // DEFAULT = off-screen RIGHT
          let animationClasses =
            "translate-x-[160%] opacity-0 scale-90 z-10";

          let transition = "3000ms";

          // ACTIVE = center
          if (isActive) {
            animationClasses =
              "translate-x-0 opacity-100 scale-125 md:scale-[1.45] z-30";
          }

          // EXITING = off-screen LEFT
          else if (isExiting) {
            animationClasses =
              "-translate-x-[160%] opacity-0 scale-90 z-20";
          }

          // RESET = teleport to RIGHT
          else if (isResetting) {
            animationClasses =
              "translate-x-[160%] opacity-0 scale-90 z-10";
            transition = "0ms";
          }

          return (
            <div
              key={m._id}
              className={`absolute transition-all transform will-change-transform ${animationClasses}`}
              style={{
                transitionDuration: transition,
                transitionTimingFunction:
                  "cubic-bezier(0.3, 0, 0.2, 1)",
              }}
            >
              <img
                src={buildImageUrl(m.image)}
                alt={m.modelName}
                className="w-[75vw] md:w-[55vw] max-w-[1400px] drop-shadow-[0_70px_80px_rgba(0,0,0,0.2)]"
              />

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-12 bg-black/20 blur-[60px] rounded-[100%] -z-10" />
            </div>
          );
        })}
      </div>

      {/* THUMBNAILS */}
      <div className="relative z-50 w-full md:w-auto md:mr-16 flex flex-row md:flex-col items-center justify-center gap-4 md:gap-8 mb-20 md:mb-0">
        {models.map((m) => (
          <button
            key={m._id}
            onClick={() => handleModelChange(m._id)}
            disabled={locked}
            className={`group relative w-32 md:w-56 p-3 bg-white/80 backdrop-blur-sm transition-all duration-1000 rounded-sm
              ${
                activeId === m._id
                  ? "shadow-2xl ring-1 ring-orange-500 scale-110"
                  : "opacity-40 grayscale hover:grayscale-0 hover:opacity-100 shadow-md"
              }`}
          >
            <img
              src={buildImageUrl(m.image)}
              alt="thumbnail"
              className="w-full h-auto transform group-hover:scale-110 transition-transform duration-1000"
            />

            <p
              className={`mt-2 text-[9px] font-black uppercase text-center tracking-tighter ${
                activeId === m._id
                  ? "text-orange-600"
                  : "text-zinc-500"
              }`}
            >
              {m.modelName}
            </p>

            <div
              className={`absolute left-0 bottom-0 h-1 bg-orange-600 transition-all duration-[3000ms] ${
                activeId === m._id ? "w-full" : "w-0"
              }`}
            />
          </button>
        ))}
      </div>

      {/* FOOTER */}
      <div className="absolute bottom-6 md:bottom-10 left-6 md:left-16 right-6 md:right-16 flex justify-between items-end">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 bg-orange-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(234,88,12,0.8)]" />
          <p className="text-[10px] text-zinc-400 font-black tracking-[0.4em] uppercase">
            Aerodynamics Optimized
          </p>
        </div>

        <div className="text-right">
          <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
            Model Year
          </p>
          <p className="text-2xl font-mono font-bold text-zinc-900 italic">
            2026
          </p>
        </div>
      </div>
    </div>
  );
};
