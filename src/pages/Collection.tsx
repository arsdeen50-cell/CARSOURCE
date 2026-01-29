import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Database,
  Cpu,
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

  // optional if you add later
  bodyType?: string;

  [key: string]: any;
};

type PriceRange = { label: string; min: number; max: number };

const BASE_URL = "https://api.carsource.in";

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return "/placeholder-car.png";
  if (imagePath.startsWith("http")) return imagePath;

  const cleanPath = imagePath.replace(/\\/g, "/").replace(/^\//, "");
  if (cleanPath.startsWith("uploads/")) return `${BASE_URL}/${cleanPath}`;
  return `${BASE_URL}/uploads/${cleanPath}`;
};

// Try to extract a number from strings like:
// "8,89,00,000" -> 88900000
// "8.89 Cr" -> 88900000
// "₹10.2 Cr" -> 102000000
const toPriceNumber = (v?: string): number => {
  if (!v) return 0;
  const s = String(v).trim();

  // Handle "Cr"
  const crMatch = s.match(/([\d.]+)\s*cr/i);
  if (crMatch) {
    const n = Number(crMatch[1]);
    return Number.isFinite(n) ? Math.round(n * 10000000) : 0;
  }

  // Remove currency symbols and commas
  const cleaned = s.replace(/[^\d.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? Math.round(num) : 0;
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

export default function Collection() {
  const [cars, setCars] = useState<BackendCar[]>([]);
  const [loading, setLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [selectedBodyType, setSelectedBodyType] = useState("All Types");
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRange>({
    label: "All Prices",
    min: 0,
    max: Number.MAX_SAFE_INTEGER,
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // ✅ Load cars from backend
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

  // ✅ Brands from backend
  const brands = useMemo(() => {
    const set = new Set<string>();
    cars.forEach((c) => {
      if (c.brand?.trim()) set.add(c.brand.trim());
    });
    return ["All Brands", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  // ✅ BodyTypes from backend (if you don’t have bodyType in DB, it’ll just be “All Types”)
  const bodyTypes = useMemo(() => {
    const set = new Set<string>();
    cars.forEach((c) => {
      if (c.bodyType?.trim()) set.add(c.bodyType.trim());
    });
    return ["All Types", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  // ✅ PriceRanges generated from backend prices
  const priceRanges = useMemo<PriceRange[]>(() => {
    const prices = cars
      .map((c) => toPriceNumber(c.exShowroomPrice || c.price || c.onRoadPrice))
      .filter((n) => n > 0)
      .sort((a, b) => a - b);

    if (prices.length === 0) {
      return [{ label: "All Prices", min: 0, max: Number.MAX_SAFE_INTEGER }];
    }

    const min = prices[0];
    const max = prices[prices.length - 1];

    // Make 4 buckets + all
    const step = Math.max(1, Math.round((max - min) / 4));

    const buckets: PriceRange[] = [
      { label: "All Prices", min: 0, max: Number.MAX_SAFE_INTEGER },
      { label: "Budget", min: min, max: min + step },
      { label: "Mid", min: min + step + 1, max: min + step * 2 },
      { label: "Premium", min: min + step * 2 + 1, max: min + step * 3 },
      { label: "Ultra", min: min + step * 3 + 1, max: max },
    ];

    return buckets;
  }, [cars]);

  // Keep selectedPriceRange valid if data changes
  useEffect(() => {
    const stillExists = priceRanges.some((r) => r.label === selectedPriceRange.label);
    if (!stillExists) setSelectedPriceRange(priceRanges[0]);
  }, [priceRanges, selectedPriceRange.label]);

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return cars
      .filter((car) => {
        const name = formatName(car).toLowerCase();
        const brand = (car.brand || "").toLowerCase();
        const model = (car.model || "").toLowerCase();
        const variant = (car.variant || "").toLowerCase();
        const engine = (car.engine || "").toLowerCase();
        const fuel = (car.fuelType || "").toLowerCase();
        const trans = (car.transmission || "").toLowerCase();

        const matchesSearch =
          q.length === 0 ||
          name.includes(q) ||
          brand.includes(q) ||
          model.includes(q) ||
          variant.includes(q) ||
          engine.includes(q) ||
          fuel.includes(q) ||
          trans.includes(q);

        const matchesBrand = selectedBrand === "All Brands" || car.brand === selectedBrand;

        const matchesBodyType =
          selectedBodyType === "All Types" || car.bodyType === selectedBodyType;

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
        {/* 1. BLACK HEADER SECTION */}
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

        {/* 2. WHITE BODY SECTION */}
        <div className="bg-white">
          {/* COMMAND BAR */}
          <section className="container-luxury -mt-8 relative z-30">
            <div className="flex flex-col md:flex-row gap-4 shadow-2xl">
              <div className="relative flex-grow group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#E33E33] transition-colors" />
                <input
                  type="text"
                  placeholder="SEARCH BY MODEL, BRAND OR SPEC..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-zinc-200 py-7 pl-16 pr-8 text-xs font-black uppercase tracking-widest text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:border-[#E33E33] transition-all"
                />
              </div>

              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`px-10 py-7 flex items-center gap-4 text-xs font-black uppercase tracking-widest transition-all ${
                  isFilterOpen
                    ? "bg-[#E33E33] text-white"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {isFilterOpen ? "Close Filters" : "Filter System"}
              </button>
            </div>

            {/* EXPANDABLE FILTER SYSTEM */}
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-x border-b border-zinc-200 bg-white shadow-xl"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-12">
                    {/* Brands */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        <Database className="w-3 h-3" /> Brand Lineage
                      </label>
                      <div className="grid grid-cols-2 gap-2">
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

                    {/* Body Types */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        <Cpu className="w-3 h-3" /> Configuration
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

                    {/* Price */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-black text-[#E33E33] uppercase tracking-widest flex items-center gap-2">
                        Value Bracket
                      </label>
                      <div className="space-y-2">
                        {priceRanges.slice(0, 5).map((range) => (
                          <button
                            key={range.label}
                            onClick={() => setSelectedPriceRange(range)}
                            className={`w-full text-left flex justify-between px-4 py-3 text-[10px] font-bold uppercase border transition-all ${
                              selectedPriceRange.label === range.label
                                ? "border-[#E33E33] text-zinc-900 bg-zinc-50"
                                : "border-zinc-100 text-zinc-400 hover:border-zinc-300"
                            }`}
                          >
                            {range.label}
                            {selectedPriceRange.label === range.label && (
                              <div className="w-2 h-2 rounded-full bg-[#E33E33]" />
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

          {/* GRID SYSTEM */}
          <section className="container-luxury pt-16 pb-24">
            {loading ? (
              <div className="py-40 text-center border border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-zinc-400 font-mono text-xs uppercase tracking-[0.3em]">
                  Loading catalog...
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
              <div className="py-40 text-center border border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-zinc-400 font-mono text-xs uppercase tracking-[0.3em] mb-8">
                  Error: No asset matches found in current parameters
                </p>
                <Button
                  onClick={() => {
                    setSelectedBrand("All Brands");
                    setSelectedBodyType("All Types");
                    setSearchQuery("");
                    setSelectedPriceRange(priceRanges[0]);
                  }}
                  className="bg-zinc-900 text-white hover:bg-[#E33E33] transition-colors uppercase font-black text-[10px] tracking-widest px-12 py-7"
                >
                  Reset System
                </Button>
              </div>
            )}
          </section>

          {/* FOOTER DATA BAR */}
          <div className="container-luxury border-t border-zinc-100 py-12">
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
