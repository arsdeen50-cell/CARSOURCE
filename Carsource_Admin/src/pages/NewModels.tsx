import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Gauge, Zap, Timer, Loader2 } from "lucide-react";

import {
  fetchNewModels,
  addNewModel,
  updateNewModel,
  removeNewModel,
} from "@/api/newModelApi";

/* ---------------- TYPES ---------------- */

interface NewModel {
  _id: string;
  brandName: string;
  modelName: string;
  image: string;
  speed: string;
  system: string;
  acceleration: string;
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
  { name: "brandName", label: "Brand Name", type: "text", required: true },
  { name: "modelName", label: "Model Name", type: "text", required: true },
  { name: "image", label: "Model Image", type: "image", required: true },
  { name: "speed", label: "Top Speed", type: "text", required: true },
  { name: "system", label: "Powertrain System", type: "text", required: true },
  { name: "acceleration", label: "Acceleration (0-100)", type: "text", required: true },
];

/* ---------------- COMPONENT ---------------- */

const NewModels = () => {
  const [items, setItems] = useState<NewModel[]>([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewModel | null>(null);

  /* ---------- LOAD ---------- */

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchNewModels();
      setItems(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.error("Load error:", err);
      alert(err.message || "Failed to load new models");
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
      const formData = new FormData();

      // TEXT
      formData.append("brandName", data.brandName);
      formData.append("modelName", data.modelName);
      formData.append("speed", data.speed);
      formData.append("system", data.system);
      formData.append("acceleration", data.acceleration);

      // IMAGE
      if (data.image instanceof File) {
        formData.append("image", data.image);
      } else if (Array.isArray(data.image) && data.image[0] instanceof File) {
        formData.append("image", data.image[0]);
      } else if (!editingItem) {
        alert("Image required");
        return;
      }

      if (editingItem) {
        await updateNewModel(editingItem._id, formData);
      } else {
        await addNewModel(formData);
      }

      setIsModalOpen(false);
      setEditingItem(null);
      await loadItems();
    } catch (err: any) {
      console.error("Save error:", err);
      alert(err.message || "Save failed");
    }
  };

  /* ---------- DELETE ---------- */

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this model?")) return;

    try {
      const res = await removeNewModel(id);
      console.log("Delete response:", res);

      await loadItems();
    } catch (err: any) {
      console.error("Delete error:", err);
      alert(err.message || "Delete failed");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <AdminLayout
      title="New Model Showcase"
      subtitle="Feature the latest automotive masterpieces"
    >
      {/* Toolbar */}
      <div className="flex justify-end mb-6">
        <Button
          onClick={() => {
            setEditingItem(null);
            setIsModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Model
        </Button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((model) => (
            <div
              key={model._id}
              className="group rounded-xl border bg-card overflow-hidden shadow-sm"
            >
              {/* Image */}
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={buildImageUrl(model.image)}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />

                {/* ACTIONS */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => {
                      setEditingItem({
                        ...model,
                        image: buildImageUrl(model.image),
                      });
                      setIsModalOpen(true);
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => handleDelete(model._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="absolute bottom-4 left-4">
                  <h3 className="text-3xl font-bold">{model.modelName}</h3>
                </div>
              </div>

              {/* Specs */}
              <div className="p-6 grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Gauge className="mx-auto mb-2 w-5 h-5" />
                  <p className="text-xs">Top Speed</p>
                  <p className="font-bold">{model.speed}</p>
                </div>

                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Zap className="mx-auto mb-2 w-5 h-5" />
                  <p className="text-xs">System</p>
                  <p className="font-bold">{model.system}</p>
                </div>

                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Timer className="mx-auto mb-2 w-5 h-5" />
                  <p className="text-xs">0–100</p>
                  <p className="font-bold">{model.acceleration}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        title={editingItem ? "Edit New Model" : "Add New Model"}
        fields={formFields}
        initialData={editingItem || {}}
        onSubmit={handleSubmit}
      />
    </AdminLayout>
  );
};

export default NewModels;
