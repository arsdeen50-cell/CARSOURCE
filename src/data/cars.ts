import rollsRoyce from "@/assets/cars/rolls-royce.jpg";
import ferrari from "@/assets/cars/ferrari.jpg";
import lamborghiniUrus from "@/assets/cars/lamborghini-urus.jpg";
import porsche from "@/assets/cars/porsche.jpg";
import bentley from "@/assets/cars/bentley.jpg";
import mercedesAmg from "@/assets/cars/mercedes-amg.jpg";

export interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  priceFormatted: string;
  kms: number;
  kmsFormatted: string;
  fuelType: string;
  transmission: string;
  bodyType: string;
  image: string;
  images?: string[];
  featured?: boolean;
  specs?: {
    engine?: string;
    power?: string;
    topSpeed?: string;
    acceleration?: string;
  };
}

export const cars: Car[] = [
  {
    id: "rolls-royce-ghost-2023",
    name: "Rolls Royce Ghost",
    brand: "Rolls Royce",
    year: 2023,
    price: 62500000,
    priceFormatted: "₹6.25 Cr",
    kms: 5200,
    kmsFormatted: "5,200 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    image: rollsRoyce,
    featured: true,
    specs: {
      engine: "6.75L V12 Twin-Turbo",
      power: "563 BHP",
      topSpeed: "250 km/h",
      acceleration: "4.8s (0-100)",
    },
  },
  {
    id: "ferrari-488-gtb-2022",
    name: "Ferrari 488 GTB",
    brand: "Ferrari",
    year: 2022,
    price: 42500000,
    priceFormatted: "₹4.25 Cr",
    kms: 8500,
    kmsFormatted: "8,500 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "Coupe",
    image: ferrari,
    featured: true,
    specs: {
      engine: "3.9L V8 Twin-Turbo",
      power: "661 BHP",
      topSpeed: "330 km/h",
      acceleration: "3.0s (0-100)",
    },
  },
  {
    id: "lamborghini-urus-2023",
    name: "Lamborghini Urus",
    brand: "Lamborghini",
    year: 2023,
    price: 38500000,
    priceFormatted: "₹3.85 Cr",
    kms: 4200,
    kmsFormatted: "4,200 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "SUV",
    image: lamborghiniUrus,
    featured: true,
    specs: {
      engine: "4.0L V8 Twin-Turbo",
      power: "641 BHP",
      topSpeed: "305 km/h",
      acceleration: "3.6s (0-100)",
    },
  },
  {
    id: "porsche-911-turbo-s-2023",
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    year: 2023,
    price: 34500000,
    priceFormatted: "₹3.45 Cr",
    kms: 3100,
    kmsFormatted: "3,100 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "Coupe",
    image: porsche,
    featured: true,
    specs: {
      engine: "3.8L Flat-6 Twin-Turbo",
      power: "640 BHP",
      topSpeed: "330 km/h",
      acceleration: "2.7s (0-100)",
    },
  },
  {
    id: "bentley-continental-gt-2022",
    name: "Bentley Continental GT",
    brand: "Bentley",
    year: 2022,
    price: 35000000,
    priceFormatted: "₹3.50 Cr",
    kms: 7800,
    kmsFormatted: "7,800 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "Coupe",
    image: bentley,
    featured: true,
    specs: {
      engine: "6.0L W12 Twin-Turbo",
      power: "626 BHP",
      topSpeed: "333 km/h",
      acceleration: "3.7s (0-100)",
    },
  },
  {
    id: "mercedes-amg-gt-2023",
    name: "Mercedes-AMG GT",
    brand: "Mercedes",
    year: 2023,
    price: 24500000,
    priceFormatted: "₹2.45 Cr",
    kms: 6200,
    kmsFormatted: "6,200 km",
    fuelType: "Petrol",
    transmission: "Automatic",
    bodyType: "Coupe",
    image: mercedesAmg,
    featured: true,
    specs: {
      engine: "4.0L V8 Biturbo",
      power: "577 BHP",
      topSpeed: "315 km/h",
      acceleration: "3.2s (0-100)",
    },
  },
];

export const brands = [
  "All Brands",
  "Rolls Royce",
  "Ferrari",
  "Lamborghini",
  "Porsche",
  "Bentley",
  "Mercedes",
  "BMW",
  "Audi",
  "Aston Martin",
  "McLaren",
];

export const bodyTypes = ["All Types", "Sedan", "SUV", "Coupe", "Convertible", "Hatchback"];
export const fuelTypes = ["All Fuel Types", "Petrol", "Diesel", "Hybrid", "Electric"];
export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹1 Cr", min: 0, max: 10000000 },
  { label: "₹1 Cr - ₹2 Cr", min: 10000000, max: 20000000 },
  { label: "₹2 Cr - ₹5 Cr", min: 20000000, max: 50000000 },
  { label: "Above ₹5 Cr", min: 50000000, max: Infinity },
];

export const showrooms = [
  {
    id: "delhi",
    city: "New Delhi",
    address: "Plot No. 45, Sector 18, Noida, Uttar Pradesh 201301",
    phone: "+91 98765 43210",
    email: "delhi@carsource.in",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    address: "Andheri East, Western Express Highway, Mumbai 400069",
    phone: "+91 98765 43211",
    email: "mumbai@carsource.in",
  },
  {
    id: "bangalore",
    city: "Bangalore",
    address: "Whitefield Main Road, Bangalore 560066",
    phone: "+91 98765 43212",
    email: "bangalore@carsource.in",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    address: "Jubilee Hills, Road No. 36, Hyderabad 500033",
    phone: "+91 98765 43213",
    email: "hyderabad@carsource.in",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    role: "Business Owner",
    content: "Exceptional experience at CarSource. The team helped me find my dream Rolls Royce. Their attention to detail and transparent process made it seamless.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Mehta",
    role: "Tech Executive",
    content: "Bought my Ferrari from CarSource. The car was in pristine condition and the certification gave me complete peace of mind. Highly recommend!",
    rating: 5,
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Film Producer",
    content: "CarSource offers the best collection of luxury cars in India. Their showroom experience is world-class and pricing is very competitive.",
    rating: 5,
  },
];
