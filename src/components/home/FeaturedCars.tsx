import { Link } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { CarCard, type UICar } from "@/components/cards/CarCard";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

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
  engine?: string;
  power?: string;
  torque?: string;
  topSpeed?: string;
  acceleration?: string;
  transmission?: string;
  fuelType?: string;
  mileage?: string;
  images?: string[];
  image?: string;
  featured?: boolean;
  [key: string]: any;
};

const BASE_URL = "https://carsource-backend.onrender.com";
const LIMIT = 6;

export function FeaturedCars() {
  const [cars, setCars] = useState<BackendCar[]>([]);
  const [loading, setLoading] = useState(false);

  const autoplayRef = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: true,
    })
  );

  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return "/placeholder-car.png";
    if (imagePath.startsWith("http")) return imagePath;
    const cleanPath = imagePath.replace(/\\/g, "/").replace(/^\//, "");
    if (cleanPath.startsWith("uploads/")) return `${BASE_URL}/${cleanPath}`;
    return `${BASE_URL}/uploads/${cleanPath}`;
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
      topSpeed: c.topSpeed,
      acceleration: c.acceleration,
    };
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchCars();
        setCars(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("FeaturedCars fetch error:", e);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const featuredCars = useMemo(() => {
    const onlyFeatured = cars.filter((c) => c.featured);
    const list = onlyFeatured.length ? onlyFeatured : cars;
    return list.slice(0, LIMIT).map(toUICar);
  }, [cars]);

  return (
    <section className="py-16 md:py-24 bg-[#F8F8F8] text-black overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        
        {/* --- HEADER --- */}
        <div className="bg-white p-8 md:p-16 mb-8 md:mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[2rem] md:rounded-[3rem] flex flex-col md:flex-row justify-between items-center md:items-end border border-white gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-400">
              <Layers className="w-3 h-3 md:w-4 md:h-4" />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em]">
                Inventory Series
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase leading-[0.9]">
              Modern <br />
              <span className="text-zinc-300 italic">Classics.</span>
            </h2>
          </div>

          <div className="w-full md:w-auto">
            <Link
              to="/collection"
              className="block text-center bg-black text-white px-8 md:px-12 py-4 md:py-5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all duration-300"
            >
              Discover More
            </Link>
          </div>
        </div>

        {/* --- CAROUSEL --- */}
        <div className="relative group px-4">
          <Carousel
            plugins={[autoplayRef.current]}
            opts={{ align: "start", loop: true }}
            className="w-full"
            onMouseEnter={() => autoplayRef.current.stop()}
            onMouseLeave={() => autoplayRef.current.reset()}
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {loading ? (
                // Skeleton-like loading state
                [1, 2, 3].map((i) => (
                  <CarouselItem key={i} className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 py-4">
                    <div className="h-[400px] w-full bg-zinc-200 animate-pulse rounded-[2rem]" />
                  </CarouselItem>
                ))
              ) : featuredCars.length === 0 ? (
                <CarouselItem className="pl-4 md:pl-6 py-8 basis-full">
                  <div className="bg-white p-10 rounded-[2rem] text-center text-sm text-zinc-500 border border-zinc-100">
                    No cars available at the moment.
                  </div>
                </CarouselItem>
              ) : (
                featuredCars.map((car, index) => (
                  <CarouselItem
                    key={car.id}
                    className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 py-4 md:py-8"
                  >
                    <CarCard car={car} index={index} />
                  </CarouselItem>
                ))
              )}
            </CarouselContent>

            {/* Navigation Arrows - Desktop: Hover, Mobile: Always visible below or on sides */}
            <div className="flex justify-center gap-4 mt-8 md:mt-0">
               {/* Previous Button */}
              <CarouselPrevious className="static md:absolute md:top-1/2 md:-left-6 lg:-left-12 md:-translate-y-1/2 translate-y-0 h-12 w-12 md:h-16 md:w-16 rounded-full border-none bg-white shadow-xl md:shadow-2xl text-black hover:bg-black hover:text-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100">
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
              </CarouselPrevious>

              {/* Next Button */}
              <CarouselNext className="static md:absolute md:top-1/2 md:-right-6 lg:-right-12 md:-translate-y-1/2 translate-y-0 h-12 w-12 md:h-16 md:w-16 rounded-full border-none bg-white shadow-xl md:shadow-2xl text-black hover:bg-black hover:text-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100">
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
              </CarouselNext>
            </div>
          </Carousel>
        </div>

        {/* --- FOOTER --- */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-block h-1 w-12 bg-zinc-200 rounded-full mb-4"></div>
          <p className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.4em] md:tracking-[0.5em] text-zinc-400 px-6">
            Swipe to explore our curated high-performance series
          </p>
        </div>
      </div>
    </section>
  );
}