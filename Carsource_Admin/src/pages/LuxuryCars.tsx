import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ContentCard } from "@/components/admin/ContentCard";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Grid, List, Loader2 } from "lucide-react";

import { fetchCars, addCar, updateCar, removeCar } from "@/api/carApi";

/* ---------------- TYPES ---------------- */

interface Car {
  _id: string;
  title: string;
  subtitle?: string;
  images?: string[];
  image?: string | string[] | File | File[];
  brand?: string;
  model?: string;
  tags?: string[];
  [key: string]: any;
}

// Ideally: use env var. Keep fallback for now.
const BASE_URL = "https://carsource-backend.onrender.com";

/* ---------------- FORM FIELDS ---------------- */

const formFields = [
  { name: "title", label: "Car Name", type: "text", required: true },
  { name: "brand", label: "Brand", type: "text", required: true },
  { name: "model", label: "Model", type: "text" },
  { name: "year", label: "Year", type: "text" },
  { name: "variant", label: "Variant", type: "text" },
  { name: "subtitle", label: "Tagline", type: "text" },
  { name: "price", label: "Price (₹)", type: "text", required: true },
  { name: "exShowroomPrice", label: "Ex-Showroom Price", type: "text" },
  { name: "onRoadPrice", label: "On-Road Price", type: "text" },
  { name: "engine", label: "Engine", type: "text" },
  { name: "power", label: "Power (HP)", type: "text" },
  { name: "torque", label: "Torque (Nm)", type: "text" },
  { name: "topSpeed", label: "Top Speed", type: "text" },
  { name: "acceleration", label: "0-100 km/h", type: "text" },
  { name: "transmission", label: "Transmission", type: "text" },
  { name: "drivetrain", label: "Drivetrain", type: "text" },
  { name: "fuelType", label: "Fuel Type", type: "text" },
  { name: "mileage", label: "Mileage", type: "text" },
  { name: "fuelTankCapacity", label: "Fuel Tank Capacity", type: "text" },
  { name: "length", label: "Length (mm)", type: "text" },
  { name: "width", label: "Width (mm)", type: "text" },
  { name: "height", label: "Height (mm)", type: "text" },
  { name: "wheelbase", label: "Wheelbase (mm)", type: "text" },
  { name: "kerbWeight", label: "Kerb Weight (kg)", type: "text" },
  { name: "bootSpace", label: "Boot Space (L)", type: "text" },
  { name: "seatingCapacity", label: "Seating Capacity", type: "text" },
  { name: "exteriorColor", label: "Exterior Colors", type: "text" },
  { name: "interiorColor", label: "Interior Colors", type: "text" },
  { name: "safetyFeatures", label: "Safety Features", type: "textarea" },
  { name: "comfortFeatures", label: "Comfort Features", type: "textarea" },
  { name: "entertainmentFeatures", label: "Entertainment Features", type: "textarea" },
  { name: "availability", label: "Availability", type: "text" },
  { name: "deliveryTime", label: "Delivery Time", type: "text" },
  { name: "warranty", label: "Warranty", type: "text" },
  { name: "image", label: "Main Image", type: "image" },
  { name: "description", label: "Full Description", type: "textarea" },
  { name: "highlights", label: "Key Highlights", type: "textarea" },
];

const LuxuryCars = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(false);

  /* ---------- HELPER: Get Image URL ---------- */
  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return "/placeholder-car.png";
    if (imagePath.startsWith("http")) return imagePath;

    const cleanPath = imagePath.replace(/\\/g, "/").replace(/^\//, "");
    if (cleanPath.startsWith("uploads/")) return `${BASE_URL}/${cleanPath}`;
    return `${BASE_URL}/uploads/${cleanPath}`;
  };

  /* ---------- FETCH ---------- */
  const loadCars = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchCars();
      setCars(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setCars([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  /* ---------- ADD / UPDATE ---------- */
  const handleSubmit = async (data: any) => {
    try {
      const formData = new FormData();

      // IMAGE HANDLING:
      // - Files go as "images"
      // - Existing URLs/paths go as "existingImages"
      if (data.image) {
        const imageItems = Array.isArray(data.image) ? data.image : [data.image];

        imageItems.forEach((img: any) => {
          if (img instanceof File) {
            formData.append("images", img);
          } else if (typeof img === "string") {
            formData.append("existingImages", img);
          }
        });
      }

      // OTHER FIELDS
      Object.entries(data).forEach(([key, value]) => {
        if (["image", "images", "existingImages"].includes(key)) return;
        if (value === null || value === undefined || value === "") return;

        if (key === "tags" && Array.isArray(value)) {
          formData.append("tags", value.join(","));
        } else {
          formData.append(key, String(value));
        }
      });

      if (editingCar) {
        await updateCar(editingCar._id, formData);
      } else {
        await addCar(formData);
      }

      setIsModalOpen(false);
      setEditingCar(null);
      await loadCars();
    } catch (err: any) {
      console.error("Submit error:", err);
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <AdminLayout title="Luxury Cars Collection" subtitle="Manage listings">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>

        <Button
          onClick={() => {
            setEditingCar(null);
            setIsModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" /> Add New Car
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {cars.map((car) => {
            const cover = car.images?.[0] || (typeof car.image === "string" ? car.image : undefined);

            return (
              <ContentCard
                key={car._id}
                title={car.title}
                subtitle={`${car.brand ?? ""} ${car.model ?? ""}`.trim()}
                image={getImageUrl(cover)}
                onEdit={() => {
                  // Make sure the modal receives an array of strings for existing images
                  const existing = car.images?.length
                    ? car.images
                    : typeof car.image === "string"
                      ? [car.image]
                      : [];

                  setEditingCar({ ...car, image: existing });
                  setIsModalOpen(true);
                }}
                onDelete={async () => {
                  if (window.confirm("Are you sure you want to delete this car?")) {
                    await removeCar(car._id);
                    loadCars();
                  }
                }}
              />
            );
          })}
        </div>
      )}

      <FormModal
        key={editingCar?._id || "new-listing"}
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCar(null);
        }}
        title={editingCar ? "Edit Luxury Car" : "Add New Luxury Car"}
        fields={formFields}
        initialData={editingCar || {}}
        onSubmit={handleSubmit}
      />
    </AdminLayout>
  );
};

export default LuxuryCars;
