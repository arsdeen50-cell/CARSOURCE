import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import {
  fetchSpatial,
  addSpatial,
  updateSpatial,
  removeSpatial,
} from "@/api/spatialApi";

/* ---------------- TYPES ---------------- */

interface Spatial {
  _id: string;
  tag: string;
  title: string;
  shortLine: string;
  image: string;
}

/* ---------------- CONFIG ---------------- */

const BASE_URL = "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

/* ---------------- FORM FIELDS ---------------- */

const formFields = [
  { name: "tag", label: "Tag", type: "text", required: true },
  { name: "title", label: "Title", type: "text", required: true },
  { name: "shortLine", label: "Short Description", type: "text", required: true },
  { name: "image", label: "Feature Image", type: "image" },
];

/* ---------------- COMPONENT ---------------- */

const SpatialIdentity = () => {
  const [items, setItems] = useState<Spatial[]>([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Spatial | null>(null);

  /* ---------- LOAD ---------- */

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchSpatial();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      alert("Failed to load spatial features");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  /* ---------- SUBMIT ---------- */

  const handleSubmit = async (data: any) => {
  try {
    console.log("FORM DATA:", data);

    const formData = new FormData();

    formData.append("tag", data.tag);
    formData.append("title", data.title);
    formData.append("shortLine", data.shortLine);

    // ✅ TAKE FIRST FILE FROM ARRAY
    if (Array.isArray(data.image) && data.image[0] instanceof File) {
      formData.append("image", data.image[0]);
    } else if (data.image instanceof File) {
      formData.append("image", data.image);
    } else {
      alert("No image file selected");
      return;
    }

    if (editingItem) {
      await updateSpatial(editingItem._id, formData);
    } else {
      await addSpatial(formData);
    }

    setIsModalOpen(false);
    setEditingItem(null);
    loadItems();
  } catch (err) {
    console.error("Save error:", err);
    alert("Save failed");
  }
};



  /* ---------- DELETE ---------- */

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this feature?")) return;

    try {
      await removeSpatial(id);
      loadItems();
    } catch {
      alert("Delete failed");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <AdminLayout
      title="Spatial Identity"
      subtitle="Define the luxury comfort experience"
    >
      <div className="flex justify-end mb-6">
        <Button
          onClick={() => {
            setEditingItem(null);
            setIsModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Spatial Feature
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="group rounded-xl border bg-card overflow-hidden"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={buildImageUrl(item.image)}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4">
                  <Badge className="gradient-gold text-primary-foreground">
                    {item.tag}
                  </Badge>
                </div>

                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100">
                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => {
                      setEditingItem({
                        ...item,
                        image: buildImageUrl(item.image),
                      });
                      setIsModalOpen(true);
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => handleDelete(item._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.shortLine}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <FormModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        title={editingItem ? "Edit Spatial Feature" : "Add Spatial Feature"}
        fields={formFields}
        initialData={editingItem || {}}
        onSubmit={handleSubmit}
      />
    </AdminLayout>
  );
};

export default SpatialIdentity;
