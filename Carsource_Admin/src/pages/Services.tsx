import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ContentCard } from "@/components/admin/ContentCard";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Grid, List, Loader2 } from "lucide-react";

import {
  fetchServices,
  addService,
  updateService,
  removeService,
} from "@/api/servicesApi";

/* ---------------- TYPES ---------------- */

interface Service {
  _id: string;
  title: string;
  subtitle?: string;
  price: string;
  duration?: string;
  description?: string;
  includes?: string;
  images: string[];
}

/* ---------------- CONFIG ---------------- */

const BASE_URL = "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  return `${BASE_URL}${path}`;
};

/* ---------------- FORM FIELDS ---------------- */

const formFields = [
  { name: "title", label: "Service Name", type: "text", required: true },
  { name: "subtitle", label: "Short Description", type: "text" },
  { name: "price", label: "Starting Price", type: "text", required: true },
  { name: "duration", label: "Service Duration", type: "text" },
  { name: "description", label: "Full Description", type: "textarea" },
  { name: "includes", label: "What's Included", type: "textarea" },
  {
    name: "images",
    label: "Service Images",
    type: "image",
    multiple: true, // Key feature: multiple images enabled
  },
];

/* ---------------- COMPONENT ---------------- */

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  /* ---------- LOAD ---------- */

  const loadServices = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchServices();
      setServices(Array.isArray(data) ? data : []);
    } catch {
      alert("Failed to load services");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  /* ---------- SUBMIT ---------- */

  const handleSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      const formData = new FormData();

      // Append standard text fields
      Object.entries(data).forEach(([k, v]) => {
        if (k !== "images" && v !== undefined && v !== null) {
          formData.append(k, v as any);
        }
      });

      // Handle Multiple Images (New Files + Existing URLs)
      if (Array.isArray(data.images)) {
        data.images.forEach((img: any) => {
          if (img instanceof File) {
            // It's a new file upload
            formData.append("images", img);
          } else if (typeof img === "string") {
            // It's an existing image, strip BASE_URL to send relative path
            const relativePath = img.replace(BASE_URL, "");
            formData.append("existingImages", relativePath);
          }
        });
      }

      if (editingService) {
        await updateService(editingService._id, formData);
      } else {
        await addService(formData);
      }

      setIsModalOpen(false);
      setEditingService(null);
      loadServices();
    } catch (error) {
      console.error("Save error:", error);
      alert("Save failed");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- DELETE ---------- */

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;

    try {
      await removeService(id);
      loadServices();
    } catch {
      alert("Delete failed");
    }
  };

  /* ---------- UI ---------- */

  return (
    <AdminLayout title="Services" subtitle="Manage service offerings">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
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
            setEditingService(null);
            setIsModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </Button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin w-8 h-8 text-primary" />
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {services.map((service) => (
            <ContentCard
              key={service._id}
              title={service.title}
              subtitle={service.subtitle}
              image={buildImageUrl(service.images?.[0])}
              tags={[service.price, service.duration].filter(Boolean) as string[]}
              onEdit={() => {
                // Important: Transform images to full URLs for the FormModal preview
                setEditingService({
                  ...service,
                  images: (service.images || []).map(buildImageUrl),
                });
                setIsModalOpen(true);
              }}
              onDelete={() => handleDelete(service._id)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingService(null);
        }}
        title={editingService ? "Edit Service" : "Add Service"}
        fields={formFields}
        initialData={editingService || {}}
        onSubmit={handleSubmit}
        isLoading={submitting} // Pass loading state to show spinner in Modal
      />
    </AdminLayout>
  );
};

export default Services;