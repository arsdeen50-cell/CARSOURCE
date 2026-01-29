import React, { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Loader2, X, Image as ImageIcon } from "lucide-react";

// Assuming these are your API helpers
import { fetchTechnical, addTechnical, updateTechnical, removeTechnical } from "@/api/technicalApi";

const BASE_URL = "https://carsource-backend.onrender.com";

const buildImageUrl = (path?: string) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  return `${BASE_URL}${path}`;
};

/* ---------------- MAIN PAGE ---------------- */
export default function TechnicalMastery() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTechnical();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Load error", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadItems(); }, [loadItems]);

  return (
    <AdminLayout title="Technical Mastery" subtitle="Engineering Excellence">
      <div className="flex justify-end mb-6">
        <Button onClick={() => { setEditingItem(null); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Feature
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin w-8 h-8" /></div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="flex gap-6 p-4 border rounded-xl bg-card items-center">
              <img src={buildImageUrl(item.images?.[0])} className="w-32 h-24 object-cover rounded-lg bg-muted" alt="" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.heading}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => { setEditingItem(item); setIsModalOpen(true); }}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="text-destructive" onClick={async () => {
                   if(confirm("Delete?")) { await removeTechnical(item._id); loadItems(); }
                }}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <TechnicalFormModal
        open={isModalOpen}
        initialData={editingItem}
        onClose={() => setIsModalOpen(false)}
        onRefresh={loadItems}
      />
    </AdminLayout>
  );
}

/* ---------------- FORM MODAL (MULTIPLE IMAGE + ADD MORE) ---------------- */
function TechnicalFormModal({ open, initialData, onClose, onRefresh }: any) {
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<any[]>([]); // Contains strings (URLs) or File objects
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form on Open
  useEffect(() => {
    if (open) {
      setHeading(initialData?.heading || "");
      setDescription(initialData?.description || "");
      setImages(initialData?.images || []);
    }
  }, [open, initialData]);

  const handleFileSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      // Append new files to existing list
      setImages((prev) => [...prev, ...newFiles]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("heading", heading);
      formData.append("description", description);

      images.forEach((img) => {
        if (img instanceof File) {
          // New file to upload
          formData.append("images", img);
        } else {
          // Existing image path to keep
          formData.append("existingImages", img);
        }
      });

      if (initialData?._id) {
        await updateTechnical(initialData._id, formData);
      } else {
        await addTechnical(formData);
      }

      onRefresh();
      onClose();
    } catch (err) {
      alert("Submit failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Feature" : "Add New Feature"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Heading</Label>
            <Input value={heading} onChange={(e) => setHeading(e.target.value)} placeholder="Enter feature name" />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the technology..." />
          </div>

          <div className="space-y-2">
            <Label>Feature Gallery</Label>
            
            <div className="grid grid-cols-4 gap-4 mt-2">
              {/* RENDER CURRENT IMAGES (PREVIEWS) */}
              {images.map((img, idx) => {
                const previewUrl = img instanceof File 
                  ? URL.createObjectURL(img) 
                  : buildImageUrl(img);

                return (
                  <div key={idx} className="relative aspect-square rounded-lg border bg-muted overflow-hidden group">
                    <img src={previewUrl} className="w-full h-full object-cover" alt="" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}

              {/* ADD MORE ICON BUTTON */}
              <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed rounded-lg cursor-pointer hover:bg-accent hover:border-primary transition-all text-muted-foreground hover:text-primary">
                <Plus className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase mt-1">Add More</span>
                <input 
                  type="file" 
                  multiple 
                  className="hidden" 
                  onChange={handleFileSelection} 
                  accept="image/*" 
                />
              </label>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {initialData ? "Update Feature" : "Save Feature"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}