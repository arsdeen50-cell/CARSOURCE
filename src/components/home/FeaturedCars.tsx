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

const BASE_URL = "https://api.carsource.in";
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

    // If it already has ₹ or "Cr" etc, leave it
    const v = String(raw).trim();
    if (v.includes("₹") || /cr/i.test(v)) return v;

    // If looks numeric-ish, prefix ₹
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

      // extra specs (shown only if space / missing earlier ones)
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
    <section className="py-24 bg-[#F8F8F8] text-black">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="bg-white p-10 md:p-16 mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-3xl flex flex-col md:flex-row justify-between items-center border border-white">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-400">
              <Layers className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em]">
                Inventory Series
              </span>
            </div>

            <h2 className="text-6xl md:text-7xl font-black tracking-tight uppercase leading-none">
              Modern <br />
              <span className="text-zinc-400">Classics.</span>
            </h2>
          </div>

          <div className="mt-8 md:mt-0">
            <Link
              to="/collection"
              className="bg-black text-white px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              Discover More
            </Link>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative group">
          <Carousel
            plugins={[autoplayRef.current]}
            opts={{ align: "start", loop: true }}
            className="w-full"
            onMouseEnter={autoplayRef.current.stop}
            onMouseLeave={autoplayRef.current.reset}
          >
            <CarouselContent className="-ml-6">
              {loading ? (
                <CarouselItem className="pl-6 py-8 basis-full">
                  <div className="bg-white p-10 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-center text-sm text-zinc-500">
                    Loading cars...
                  </div>
                </CarouselItem>
              ) : featuredCars.length === 0 ? (
                <CarouselItem className="pl-6 py-8 basis-full">
                  <div className="bg-white p-10 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-center text-sm text-zinc-500">
                    No cars found.
                  </div>
                </CarouselItem>
              ) : (
                featuredCars.map((car, index) => (
                  <CarouselItem
                    key={car.id}
                    className="pl-6 md:basis-1/2 lg:basis-1/3 py-8"
                  >
                    <CarCard car={car} index={index} />
                  </CarouselItem>
                ))
              )}
            </CarouselContent>

            {/* Arrows */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:-left-8 transition-all duration-500">
              <CarouselPrevious className="h-16 w-16 rounded-full border-none bg-white shadow-2xl text-black hover:bg-black hover:text-white transition-all static translate-y-0">
                <ArrowLeft className="w-6 h-6" />
              </CarouselPrevious>
            </div>

            <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:-right-8 transition-all duration-500">
              <CarouselNext className="h-16 w-16 rounded-full border-none bg-white shadow-2xl text-black hover:bg-black hover:text-white transition-all static translate-y-0">
                <ArrowRight className="w-6 h-6" />
              </CarouselNext>
            </div>
          </Carousel>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="inline-block h-1 w-12 bg-white rounded-full mb-4"></div>
          <p className="text-[10px] font-mono uppercase tracking-[0.5em] text-zinc-400">
            Slide to explore curated performance
          </p>
        </div>
      </div>
    </section>
  );
}
