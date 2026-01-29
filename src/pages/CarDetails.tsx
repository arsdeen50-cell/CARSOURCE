import { useParams, Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Fuel,
  Settings,
  Phone,
  MessageCircle,
  ShieldCheck,
  Download,
  Share2,
  Activity,
  Zap,
  CreditCard,
  X,
  User,
  FileText,
  Gauge,
} from "lucide-react";

import { Layout } from "@/components/layout/Layout";
import { CarCard, type UICar } from "@/components/cards/CarCard";
import { fetchCarById, fetchCars } from "@/api/carApi";

declare global {
  interface Window {
    Razorpay: any;
  }
}

type BackendCar = {
  _id: string;

  title?: string;
  subtitle?: string;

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
  drivetrain?: string;

  fuelType?: string;
  mileage?: string;
  fuelTankCapacity?: string;

  length?: string;
  width?: string;
  height?: string;
  wheelbase?: string;
  kerbWeight?: string;
  bootSpace?: string;
  seatingCapacity?: string;

  exteriorColor?: string;
  interiorColor?: string;

  safetyFeatures?: string;
  comfortFeatures?: string;
  entertainmentFeatures?: string;

  availability?: string;
  deliveryTime?: string;
  warranty?: string;

  description?: string;
  highlights?: string;

  images?: string[];
  image?: string;

  [key: string]: any;
};

const BASE_URL = "https://carsource-backend.onrender.com";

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

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();

  const [car, setCar] = useState<BackendCar | null>(null);
  const [allCars, setAllCars] = useState<BackendCar[]>([]);
  const [loading, setLoading] = useState(true);

  // Verification Modal
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    phone: "",
    idProof: "",
  });

  // Gallery viewer (click thumbnails -> set hero image)
  const [activeImage, setActiveImage] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        setLoading(true);
        const [carData, list] = await Promise.all([fetchCarById(id), fetchCars()]);

        const fetchedCar: BackendCar | null = carData || null;
        setCar(fetchedCar);

        setAllCars(Array.isArray(list) ? list : []);

        // set default hero image from images[0]
        const first =
          fetchedCar?.images?.[0] ||
          fetchedCar?.image ||
          "";
        setActiveImage(first ? getImageUrl(first) : "/placeholder-car.png");
      } catch (e) {
        console.error("CarDetails fetch error:", e);
        setCar(null);
        setAllCars([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const carName = car ? formatName(car) : "";
  const carPrice = car ? formatPriceLabel(car) : undefined;

  const gallery = useMemo(() => {
    if (!car) return [];
    const imgs = (car.images && car.images.length ? car.images : (car.image ? [car.image] : []));
    // normalize to full URLs
    return imgs.map(getImageUrl);
  }, [car]);

  // Similar cars: filter out current and show 3
  const relatedCars = useMemo(() => {
    if (!car) return [];
    return allCars
      .filter((c) => c?._id && c._id !== car._id)
      .slice(0, 3)
      .map(toUICar);
  }, [allCars, car]);

  // Key spec tiles (only present values)
  const keySpecTiles = useMemo(() => {
    if (!car) return [];
    const tiles = [
      { label: "Engine", val: car.engine, icon: Gauge },
      { label: "Power", val: car.power, icon: Gauge },
      { label: "Torque", val: car.torque, icon: Gauge },
      { label: "Top Speed", val: car.topSpeed, icon: Activity },
      { label: "0-100", val: car.acceleration, icon: Activity },
      { label: "Fuel", val: car.fuelType, icon: Fuel },
      { label: "Gearbox", val: car.transmission, icon: Settings },
      { label: "Drivetrain", val: car.drivetrain, icon: Settings },
    ].filter((t) => t.val && String(t.val).trim().length > 0);

    return tiles.slice(0, 4);
  }, [car]);

  // Full details rows (only present)
  const detailRows = useMemo(() => {
    if (!car) return [];
    const rows: Array<{ label: string; val: string }> = [
      { label: "Brand", val: car.brand || "" },
      { label: "Model", val: car.model || "" },
      { label: "Year", val: car.year || "" },
      { label: "Variant", val: car.variant || "" },

      { label: "Ex-Showroom", val: car.exShowroomPrice || "" },
      { label: "On-Road", val: car.onRoadPrice || "" },
      { label: "Price", val: car.price || "" },

      { label: "Engine", val: car.engine || "" },
      { label: "Power", val: car.power || "" },
      { label: "Torque", val: car.torque || "" },
      { label: "Top Speed", val: car.topSpeed || "" },
      { label: "0-100", val: car.acceleration || "" },

      { label: "Transmission", val: car.transmission || "" },
      { label: "Drivetrain", val: car.drivetrain || "" },
      { label: "Fuel Type", val: car.fuelType || "" },
      { label: "Mileage", val: car.mileage || "" },
      { label: "Fuel Tank", val: car.fuelTankCapacity || "" },

      { label: "Length", val: car.length || "" },
      { label: "Width", val: car.width || "" },
      { label: "Height", val: car.height || "" },
      { label: "Wheelbase", val: car.wheelbase || "" },
      { label: "Kerb Weight", val: car.kerbWeight || "" },
      { label: "Boot Space", val: car.bootSpace || "" },
      { label: "Seating", val: car.seatingCapacity || "" },

      { label: "Exterior", val: car.exteriorColor || "" },
      { label: "Interior", val: car.interiorColor || "" },

      { label: "Availability", val: car.availability || "" },
      { label: "Delivery", val: car.deliveryTime || "" },
      { label: "Warranty", val: car.warranty || "" },
    ].filter((r) => r.val && String(r.val).trim().length > 0);

    return rows;
  }, [car]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!car) return;

    setIsVerifyOpen(false);

    const options = {
      key: "YOUR_RAZORPAY_KEY",
      amount: 5000000, // 50,000 INR in paise
      currency: "INR",
      name: "CARSOURCE_INDIA",
      description: `Securing Asset: ${carName}`,
      image: "/logo.png",
      handler: function (response: any) {
        alert(`Payment Success: ${response.razorpay_payment_id}`);
        console.log("Verified User Data:", userData);
      },
      prefill: {
        name: userData.fullName,
        email: userData.email,
        contact: userData.phone,
      },
      theme: { color: "#ea580c" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (loading) {
    return (
      <Layout>
        <div className="pt-40 pb-20 bg-white text-center min-h-screen">
          <p className="text-zinc-400 font-mono mb-4 uppercase tracking-widest text-xs">
            Loading dossier...
          </p>
        </div>
      </Layout>
    );
  }

  if (!car) {
    return (
      <Layout>
        <div className="pt-40 pb-20 bg-white text-center min-h-screen">
          <p className="text-zinc-400 font-mono mb-4 uppercase tracking-widest text-xs">
            Error: Unit Not Found
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-zinc-900 mb-8">
            Asset Missing from Archive
          </h1>
          <Link
            to="/collection"
            className="text-orange-600 font-black uppercase tracking-[0.3em] text-[10px] hover:underline"
          >
            Return to Collection
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <main className="bg-white text-zinc-950 min-h-screen transition-colors duration-500">
        {/* VERIFICATION MODAL */}
        <AnimatePresence>
          {isVerifyOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsVerifyOpen(false)}
                className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-lg p-8 md:p-12 shadow-2xl border-t-8 border-orange-600"
              >
                <button
                  onClick={() => setIsVerifyOpen(false)}
                  className="absolute top-6 right-6 text-zinc-400 hover:text-orange-600 transition-colors"
                >
                  <X size={24} />
                </button>

                <header className="mb-8">
                  <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.4em] mb-2">
                    Protocol_Verification
                  </p>
                  <h2 className="text-3xl font-black uppercase tracking-tighter text-zinc-900">
                    Buyer Authentication
                  </h2>
                </header>

                <form onSubmit={handleBooking} className="space-y-5">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
                    <input
                      required
                      name="fullName"
                      type="text"
                      placeholder="FULL_LEGAL_NAME"
                      onChange={handleInputChange}
                      className="w-full bg-zinc-50 border border-zinc-100 py-4 pl-12 pr-4 text-[11px] font-mono outline-none focus:border-orange-600 transition-all uppercase tracking-widest"
                    />
                  </div>
                  <div className="relative">
                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="EMAIL_UPLINK"
                      onChange={handleInputChange}
                      className="w-full bg-zinc-50 border border-zinc-100 py-4 pl-12 pr-4 text-[11px] font-mono outline-none focus:border-orange-600 transition-all uppercase tracking-widest"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="CONTACT_UPLINK"
                      onChange={handleInputChange}
                      className="w-full bg-zinc-50 border border-zinc-100 py-4 pl-12 pr-4 text-[11px] font-mono outline-none focus:border-orange-600 transition-all uppercase tracking-widest"
                    />
                  </div>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
                    <input
                      required
                      name="idProof"
                      type="text"
                      placeholder="ID_PROOF_NUMBER (PAN/AADHAR)"
                      onChange={handleInputChange}
                      className="w-full bg-zinc-50 border border-zinc-100 py-4 pl-12 pr-4 text-[11px] font-mono outline-none focus:border-orange-600 transition-all uppercase tracking-widest"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-zinc-900 text-white py-6 font-black uppercase tracking-[0.3em] text-[11px] hover:bg-orange-600 transition-all mt-4 flex items-center justify-center gap-3"
                  >
                    Authorize & Proceed to Payment <Zap size={14} className="fill-white" />
                  </button>
                  <p className="text-[8px] text-center text-zinc-400 font-bold uppercase tracking-widest">
                    Encrypted via RSA_SECURE_2.1
                  </p>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* HEADER */}
        <header className="relative pt-32 pb-20 overflow-hidden min-h-[600px] flex items-center bg-[#050505]">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(80,80,80,1) 0%, rgba(5,5,5,1) 75%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 20%, transparent 50%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-95" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
          </div>

          <div className="container-luxury relative z-10 w-full">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-orange-600">
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em]">
                    Asset_Dossier // {car._id}
                  </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.5)]">
                  {carName}
                </h1>

                {car.subtitle ? (
                  <p className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest italic">
                    {car.subtitle}
                  </p>
                ) : null}
              </div>

              {carPrice ? (
                <div className="text-right">
                  <p className="text-orange-600 text-4xl md:text-5xl font-mono font-bold tracking-tighter">
                    {carPrice}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {/* STICKY NAV */}
        {/* <div className="border-b border-zinc-100 bg-white/90 backdrop-blur-md sticky top-20 z-40 shadow-sm">
          <div className="container-luxury py-4 flex justify-between items-center">
            <Link
              to="/collection"
              className="flex items-center gap-3 text-zinc-400 hover:text-zinc-900 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">
                Exit_Archive
              </span>
            </Link>

            <div className="flex gap-6 items-center">
              <span className="hidden md:block text-[9px] font-bold text-zinc-300 uppercase tracking-widest">
                Protocol: RSA_SECURE
              </span>
              <div className="h-4 w-px bg-zinc-100 hidden md:block" />
              <Share2 className="w-4 h-4 text-zinc-400 cursor-pointer hover:text-orange-600" />
              <Download className="w-4 h-4 text-zinc-400 cursor-pointer hover:text-orange-600" />
            </div>
          </div>
        </div> */}

        {/* MAIN CONTENT */}
        <div className="container-luxury py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* LEFT */}
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-video bg-zinc-50 overflow-hidden border border-zinc-100 shadow-inner group"
              >
                <img
                  src={activeImage || "/placeholder-car.png"}
                  alt={carName}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 border-l-4 border-orange-600">
                  <p className="text-zinc-900 text-[9px] font-black uppercase tracking-[0.3em]">
                    Verified_Asset // Grade_A+
                  </p>
                </div>
              </motion.div>

              {/* Gallery thumbnails under hero (optional, only if > 1) */}
              {gallery.length > 1 ? (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {gallery.map((img, idx) => (
                    <button
                      key={img + idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative aspect-[4/3] overflow-hidden border transition-all ${
                        activeImage === img ? "border-orange-600" : "border-zinc-200 hover:border-zinc-900"
                      }`}
                      title="View image"
                      type="button"
                    >
                      <img src={img} alt={`${carName} ${idx + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
                    </button>
                  ))}
                </div>
              ) : null}

              {/* Highlights / Description */}
              {(car.highlights || car.description) ? (
                <div className="pt-12 border-t border-zinc-100 space-y-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600">
                    Technical_Description.txt
                  </h3>

                  {car.highlights ? (
                    <p className="text-zinc-900 text-sm font-black uppercase tracking-tight">
                      {car.highlights}
                    </p>
                  ) : null}

                  {car.description ? (
                    <p className="text-zinc-500 text-base leading-relaxed max-w-2xl font-semibold uppercase tracking-tight">
                      {car.description}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {/* Feature blocks */}
              {(car.safetyFeatures || car.comfortFeatures || car.entertainmentFeatures) ? (
                <div className="pt-12 border-t border-zinc-100 space-y-10">
                  {car.safetyFeatures ? (
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-900 mb-3">
                        Safety_Features
                      </h4>
                      <p className="text-zinc-500 text-sm font-mono uppercase tracking-wide">
                        {car.safetyFeatures}
                      </p>
                    </div>
                  ) : null}

                  {car.comfortFeatures ? (
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-900 mb-3">
                        Comfort_Features
                      </h4>
                      <p className="text-zinc-500 text-sm font-mono uppercase tracking-wide">
                        {car.comfortFeatures}
                      </p>
                    </div>
                  ) : null}

                  {car.entertainmentFeatures ? (
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-900 mb-3">
                        Entertainment_Features
                      </h4>
                      <p className="text-zinc-500 text-sm font-mono uppercase tracking-wide">
                        {car.entertainmentFeatures}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 space-y-10">
              {/* Key tiles */}
              {keySpecTiles.length ? (
                <div className="grid grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 shadow-xl">
                  {keySpecTiles.map((spec, i) => (
                    <div key={i} className="bg-white p-8 space-y-4 group">
                      <spec.icon className="w-5 h-5 text-zinc-200 group-hover:text-orange-600 transition-colors" />
                      <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">
                        {spec.label}
                      </p>
                      <p className="text-sm font-black uppercase text-zinc-900">
                        {spec.val}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Full specs */}
              {detailRows.length ? (
                <div className="border border-zinc-100 bg-white shadow-sm">
                  <div className="p-8 border-b border-zinc-100">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600">
                      Full_Specs.log
                    </h3>
                  </div>
                  <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {detailRows.map((r) => (
                      <div key={r.label} className="space-y-1">
                        <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">
                          {r.label}
                        </p>
                        <p className="text-sm font-black uppercase text-zinc-900">
                          {r.val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Action buttons */}
              <div className="space-y-4 pt-6">
                <button
                  onClick={() => setIsVerifyOpen(true)}
                  className="w-full bg-zinc-900 text-white py-8 font-black uppercase tracking-[0.3em] text-[11px] hover:bg-orange-600 transition-all duration-500 flex items-center justify-center gap-4 shadow-2xl group"
                >
                  <CreditCard className="w-5 h-5 group-hover:animate-bounce" />
                  Book Your Comfort // 50,000 INR
                </button>

                <div className="flex items-center gap-2 justify-center text-[8px] font-black text-zinc-400 uppercase tracking-widest py-2">
                  <ShieldCheck className="w-3 h-3 text-orange-600" />
                  Encrypted_Payment_Protocol_AES_256
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="bg-white text-zinc-900 py-6 font-black uppercase tracking-[0.2em] text-[9px] border border-zinc-200 hover:border-zinc-900 transition-all flex items-center justify-center gap-3">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </button>
                  <button className="bg-white text-zinc-900 py-6 font-black uppercase tracking-[0.2em] text-[9px] border border-zinc-200 hover:border-zinc-900 transition-all flex items-center justify-center gap-3">
                    <Phone className="w-4 h-4" /> Request Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ BOTTOM GALLERY: ALL IMAGES */}
        {gallery.length ? (
          <section className="border-t border-zinc-100 pt-16 pb-20 bg-white">
            <div className="container-luxury">
              <div className="flex items-end justify-between mb-10">
                <div className="space-y-2">
                  <div className="w-10 h-1 bg-orange-600" />
                  <h2 className="text-3xl font-black uppercase tracking-tighter text-zinc-900 leading-none">
                    Asset <span className="text-orange-600">Gallery</span>
                  </h2>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                  {gallery.length.toString().padStart(2, "0")} Frames
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    onClick={() => {
                      setActiveImage(img);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="relative aspect-[4/3] overflow-hidden border border-zinc-200 hover:border-orange-600 transition-all"
                    type="button"
                    title="Open image"
                  >
                    <img
                      src={img}
                      alt={`${carName} gallery ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* ✅ RELATED SECTION (SIMILAR CARS) */}
        {relatedCars.length ? (
          <section className="border-t border-zinc-100 pt-24 pb-32 bg-zinc-50/30">
            <div className="container-luxury">
              <div className="flex justify-between items-end mb-16">
                <div className="space-y-2">
                  <div className="w-10 h-1 bg-orange-600" />
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-zinc-900 leading-none">
                    Related <br /> <span className="text-orange-600">Archive</span>
                  </h2>
                </div>
                <Link
                  to="/collection"
                  className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-orange-600 transition-colors border-b border-transparent hover:border-orange-600 pb-1"
                >
                  Browse_All
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-100 border border-zinc-100">
                {relatedCars.map((c, index) => (
                  <div key={c.id} className="bg-white p-2">
                    <CarCard car={c} index={index} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </Layout>
  );
}
