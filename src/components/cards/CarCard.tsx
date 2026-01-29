import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Fuel, Calendar, Gauge, Settings } from "lucide-react";

export type UICar = {
  id: string;
  name: string;
  image: string;

  priceLabel?: string;

  year?: string;
  fuelType?: string;
  transmission?: string;

  // extra backend fields (optional)
  mileage?: string;
  engine?: string;
  power?: string;
  topSpeed?: string;
  acceleration?: string;
};

interface CarCardProps {
  car: UICar;
  index?: number;
}

export function CarCard({ car, index = 0 }: CarCardProps) {
  // Build spec list with priority, then pick first 4 existing values.
  const specs = [
    car.year ? { icon: Calendar, value: car.year } : null,
    car.fuelType ? { icon: Fuel, value: car.fuelType } : null,
    car.transmission ? { icon: Settings, value: car.transmission } : null,

    // fallback specs if above missing
    car.power ? { icon: Gauge, value: car.power } : null,
    car.engine ? { icon: Gauge, value: car.engine } : null,
    car.mileage ? { icon: Gauge, value: car.mileage } : null,
    car.topSpeed ? { icon: Gauge, value: car.topSpeed } : null,
    car.acceleration ? { icon: Gauge, value: car.acceleration } : null,
  ]
    .filter(Boolean)
    .slice(0, 4) as Array<{ icon: any; value: string }>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/car/${car.id}`}>
        <div className="bg-black rounded-xl overflow-hidden border border-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Price Badge (only if exists) */}
            {car.priceLabel ? (
              <div className="absolute top-4 right-4 bg-white text-black px-4 py-2 rounded font-bold text-sm">
                {car.priceLabel}
              </div>
            ) : null}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold mb-3 text-white transition-colors">
              {car.name}
            </h3>

            {/* Specs Grid (only present specs) */}
            {specs.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 mb-5">
                {specs.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="flex items-center gap-2 text-sm text-white/60">
                      <Icon className="w-4 h-4 text-white/60" />
                      <span className="truncate">{s.value}</span>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-white/40 uppercase tracking-wider">
                View Details
              </span>
              <span className="text-white text-sm">→</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
