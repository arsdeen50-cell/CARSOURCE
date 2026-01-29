import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Database,
  Cpu,
  CircleDollarSign,
} from "lucide-react";

import { Layout } from "@/components/layout/Layout";
import { CarCard, type UICar } from "@/components/cards/CarCard";
import { Button } from "@/components/ui/button";

import { fetchCars } from "@/api/carApi";

type BackendCar = {
  _id: string;
  title?: string;
  brand?: string;
  model?: string;
  year?: string;
  variant?: string;
  price?: string;
  exShowroomPrice?: string;
  onRoadPrice?: string;
  transmission?: string;
  fuelType?: string;
  mileage?: string;
  engine?: string;
  power?: string;
  images?: string[];
  image?: string;
  bodyType?: string;
  [key: string]: any;
};

type PriceRange = { label: string; min: number; max: number };

const BASE_URL = "https://carsource-backend.onrender.com";

/* ---------------- HELPERS ---------------- */

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return "/placeholder-car.png";
  if (imagePath.startsWith("http")) return imagePath;
  const cleanPath = imagePath.replace(/\\/g, "/").replace(/^\//, "");
  if (cleanPath.startsWith("uploads/")) return `${BASE_URL}/${cleanPath}`;
  return `${BASE_URL}/uploads/${cleanPath}`;
};

const toPriceNumber = (v?: string): number => {
  if (!v) return 0;
  const s = String(v).toLowerCase().trim();

  // Remove commas for easier parsing
  const cleanStr = s.replace(/,/g, "");

  // Handle "Cr" (Crore)
  const crMatch = cleanStr.match(/([\d.]+)\s*cr/);
  if (crMatch) {
    const n = parseFloat(crMatch[1]);
    return isNaN(n) ? 0 : Math.round(n * 10000000);
  }

  // Handle "L" (Lakh)
  const lMatch = cleanStr.match(/([\d.]+)\s*l/);
  if (lMatch) {
    const n = parseFloat(lMatch[1]);
    return isNaN(n) ? 0 : Math.round(n * 100000);
  }

  // Pure numeric cleanup
  const num = parseFloat(cleanStr.replace(/[^\d.]/g, ""));
  return isNaN(num) ? 0 : Math.round(num);
};

const formatName = (c: BackendCar) => {
  if (c.title?.trim()) return c.title.trim();
  const fallback = `${c.brand ?? ""} ${c.model ?? ""}`.trim();
  return fallback || "Unknown Car";
};

const formatPriceLabel = (c: BackendCar) => {
  const raw = c.exShowroomPrice || c.price || c.onRoadPrice;
  if (!raw) return undefined;
  const v = String(raw).trim();
  if (v.includes("₹") || /cr/i.test(v)) return v;
  return `₹${v}`;
};

const toUICar = (c: BackendCar): UICar => {
  const cover = c.images?.[0] || c.image;
  return {
    id: c._id,
    name: formatName(c),
    image: getImageUrl(cover),
    priceLabel: formatPriceLabel(c),
    year: c.year,
    fuelType: c.fuelType,
    transmission: c.transmission,
    mileage: c.mileage,
    engine: c.engine,
    power: c.power,
  };
};

/* ---------------- PRICE CONFIG ---------------- */

const FIXED_PRICE_RANGES: PriceRange[] = [
  { label: "All Prices", min: 0, max: 2000000000 },
  { label: "Under 50 Lakh", min: 0, max: 5000000 },
  { label: "50 Lakh - 1 Crore", min: 5000001, max: 10000000 },
  { label: "1 Crore - 3 Crore", min: 10000001, max: 30000000 },
  { label: "3 Crore - 7 Crore", min: 30000001, max: 70000000 },
  { label: "Above 7 Crore", min: 70000001, max: 2000000000 },
];

/* ---------------- MAIN COMPONENT ---------------- */

export default function Collection() {
  const [cars, setCars] = useState<BackendCar[]>([]);
  const [loading, setLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [selectedBodyType, setSelectedBodyType] = useState("All Types");
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRange>(FIXED_PRICE_RANGES[0]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchCars();
        setCars(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Collection fetch error:", e);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const brands = useMemo(() => {
    const set = new Set<string>();
    cars.forEach((c) => {
      if (c.brand?.trim()) set.add(c.brand.trim());
    });
    return ["All Brands", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  const bodyTypes = useMemo(() => {
    const set = new Set<string>();
    cars.forEach((c) => {
      if (c.bodyType?.trim()) set.add(c.bodyType.trim());
    });
    return ["All Types", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return cars
      .filter((car) => {
        const name = formatName(car).toLowerCase();
        const brand = (car.brand || "").toLowerCase();
        const model = (car.model || "").toLowerCase();
        const variant = (car.variant || "").toLowerCase();

        const matchesSearch =
          q.length === 0 ||
          name.includes(q) ||
          brand.includes(q) ||
          model.includes(q) ||
          variant.includes(q);

        const matchesBrand = selectedBrand === "All Brands" || car.brand === selectedBrand;
        const matchesBodyType = selectedBodyType === "All Types" || car.bodyType === selectedBodyType;

        const priceNum = toPriceNumber(car.exShowroomPrice || car.price || car.onRoadPrice);
        const matchesPrice =
          priceNum >= selectedPriceRange.min && priceNum <= selectedPriceRange.max;

        return matchesSearch && matchesBrand && matchesBodyType && matchesPrice;
      })
      .map(toUICar);
  }, [cars, searchQuery, selectedBrand, selectedBodyType, selectedPriceRange]);

  return (
    <Layout>
      <main className="min-h-screen bg-white transition-colors duration-500">
        
        {/* 1. HEADER */}
        <header className="relative pt-32 pb-20 overflow-hidden min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, rgba(17,17,17,1) 60%, rgba(5,5,5,1) 100%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
          </div>

          <div className="container-luxury relative z-10 w-full">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="w-12 h-[1px] bg-orange-600" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600">
                    Stock Node: BOM-BKC
                  </span>
                </div>

                <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-2xl">
                  The <br />
                  <span className="text-zinc-950 [text-shadow:_-1px_-1px_0_#52525b,_1px_-1px_0_#52525b,_-1px_1px_0_#52525b,_1px_1px_0_#52525b]">
                    Archive
                  </span>
                </h1>
              </div>

              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
                    Active Catalog
                  </p>
                  <p className="text-4xl md:text-5xl font-mono font-bold tracking-tighter text-white">
                    {filteredCars.length.toString().padStart(2, "0")}
                    <span className="text-orange-600 mx-1">/</span>
                    {cars.length.toString().padStart(2, "0")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 2. BODY & FILTERS */}
        <div className="bg-white">
          <section className="container-luxury -mt-10 relative z-30 px-6">
            <div className="flex flex-col md:flex-row gap-0 shadow-2xl border border-zinc-100">
              {/* Search input */}
              <div className="relative flex-grow group bg-white">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#E33E33] transition-colors" />
                <input
                  type="text"
                  placeholder="SEARCH MODEL OR BRAND..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent py-8 pl-16 pr-8 text-xs font-black uppercase tracking-widest text-zinc-900 placeholder:text-zinc-300 focus:outline-none"
                />
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`px-10 py-8 flex items-center justify-center gap-4 text-xs font-black uppercase tracking-widest transition-all ${
                  isFilterOpen ? "bg-[#E33E33] text-white" : "bg-zinc-900 text-white hover:bg-black"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {isFilterOpen ? "Confirm Selection" : "Filter System"}
              </button>
            </div>

            {/* EXPANDABLE FILTER SYSTEM */}
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-x border-b border-zinc-100 bg-white shadow-2xl"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-8 md:p-12">
                    
                    {/* Brand Section */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        <Database className="w-3 h-3" /> Brand Archive
                      </label>
                      <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-2 scrollbar-thin">
                        {brands.map((brand) => (
                          <button
                            key={brand}
                            onClick={() => setSelectedBrand(brand)}
                            className={`text-left px-4 py-3 text-[10px] font-bold uppercase border transition-all ${
                              selectedBrand === brand
                                ? "border-zinc-900 text-white bg-zinc-900"
                                : "border-zinc-100 text-zinc-400 hover:border-zinc-300"
                            }`}
                          >
                            {brand}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Configuration Section */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        <Cpu className="w-3 h-3" /> Body Variant
                      </label>
                      <div className="space-y-2">
                        {bodyTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => setSelectedBodyType(type)}
                            className={`w-full text-left px-4 py-3 text-[10px] font-bold uppercase border transition-all ${
                              selectedBodyType === type
                                ? "border-zinc-900 text-white bg-zinc-900"
                                : "border-zinc-100 text-zinc-400 hover:border-zinc-300"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Curated Price Section */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        <CircleDollarSign className="w-3 h-3" /> Price Bracket
                      </label>
                      <div className="space-y-2">
                        {FIXED_PRICE_RANGES.map((range) => (
                          <button
                            key={range.label}
                            onClick={() => setSelectedPriceRange(range)}
                            className={`w-full text-left flex justify-between px-4 py-3 text-[10px] font-bold uppercase border transition-all ${
                              selectedPriceRange.label === range.label
                                ? "border-[#E33E33] text-[#E33E33] bg-zinc-50"
                                : "border-zinc-100 text-zinc-400 hover:border-zinc-300"
                            }`}
                          >
                            {range.label}
                            {selectedPriceRange.label === range.label && (
                              <div className="w-1.5 h-1.5 rounded-full bg-[#E33E33] animate-pulse" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* GRID */}
          <section className="container-luxury pt-16 pb-24 px-6">
            {loading ? (
              <div className="py-40 text-center border border-dashed border-zinc-200">
                <div className="w-10 h-10 border-2 border-zinc-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-zinc-400 font-mono text-xs uppercase tracking-[0.3em]">
                  Initializing Assets...
                </p>
              </div>
            ) : filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-100 border border-zinc-100 shadow-sm">
                {filteredCars.map((car, index) => (
                  <div key={car.id} className="bg-white">
                    <CarCard car={car} index={index} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-40 text-center border border-dashed border-zinc-200 bg-zinc-50 rounded-[2rem]">
                <p className="text-zinc-400 font-mono text-xs uppercase tracking-[0.3em] mb-8">
                  Zero assets found matching criteria
                </p>
                <Button
                  onClick={() => {
                    setSelectedBrand("All Brands");
                    setSelectedBodyType("All Types");
                    setSearchQuery("");
                    setSelectedPriceRange(FIXED_PRICE_RANGES[0]);
                  }}
                  className="bg-zinc-900 text-white hover:bg-[#E33E33] transition-colors uppercase font-black text-[10px] tracking-widest px-12 py-7 h-auto rounded-full"
                >
                  Reset All Systems
                </Button>
              </div>
            )}
          </section>

          {/* DATA BAR */}
          <div className="container-luxury border-t border-zinc-100 py-12 px-6">
            <div className="flex flex-wrap justify-between items-center gap-6 text-[9px] font-mono font-bold text-zinc-300 uppercase tracking-widest">
              <div className="flex items-center gap-4">
                <span>Last_Sync: {new Date().toLocaleDateString()}</span>
                <span className="text-[#E33E33]">●</span>
                <span>Access: Public_Authorized</span>
              </div>
              <p>© CARSOURCE_ARCHIVE_SYSTEM_V4.0</p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}