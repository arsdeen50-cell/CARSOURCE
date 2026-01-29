import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState, useRef } from "react";
import { X, Video, FileText, Plus, Loader2 } from "lucide-react";

const BASE_URL = "https://carsource-backend.onrender.com"; // backend

interface FormField {
  name: string;
  label: string;
  type: "text" | "textarea" | "image" | "video" | "number";
  placeholder?: string;
  required?: boolean;
  section?: string;
  multiple?: boolean;
}

interface FormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void;
  initialData?: Record<string, any>;
  isLoading?: boolean;
}

export function FormModal({
  open,
  onClose,
  title,
  fields,
  onSubmit,
  initialData = {},
  isLoading,
}: FormModalProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  /* ---------- SYNC DATA ON MODAL OPEN ---------- */
  useEffect(() => {
    if (open) {
      const cleanedData = { ...initialData };

      fields.forEach((f) => {
        if (f.type === "image") {
          const val = initialData?.[f.name];
          cleanedData[f.name] = Array.isArray(val)
            ? [...val]
            : val
            ? [val]
            : [];
        }
      });

      setFormData(cleanedData);
    } else {
      setFormData({});
    }
  }, [open, initialData, fields]);

  /* ---------- CLEAN OBJECT URLS ---------- */
  useEffect(() => {
    return () => {
      Object.values(formData)
        .flat()
        .forEach((img: any) => {
          if (img instanceof File) {
            URL.revokeObjectURL(img);
          }
        });
    };
  }, []);

  /* ---------- ADD IMAGES ---------- */
  const handleFileChange = (name: string, files: FileList | null) => {
    if (!files) return;

    const newFiles = Array.from(files);

    setFormData((prev) => {
      const currentImages = Array.isArray(prev[name]) ? prev[name] : [];

      return {
        ...prev,
        [name]: [...currentImages, ...newFiles],
      };
    });

    if (fileInputRefs.current[name]) {
      fileInputRefs.current[name]!.value = "";
    }
  };

  /* ---------- REMOVE IMAGE ---------- */
  const removeImage = (fieldName: string, index: number) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: (prev[fieldName] as any[]).filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  /* ---------- GROUP SECTIONS ---------- */
  const groupedFields = fields.reduce((acc, field) => {
    const section = field.section || "General";
    if (!acc[section]) acc[section] = [];
    acc[section].push(field);
    return acc;
  }, {} as Record<string, FormField[]>);

  const sections = Object.keys(groupedFields);

  /* ---------- IMAGE SRC HELPER ---------- */
  const getPreviewSrc = (img: any) => {
    if (img instanceof File) return URL.createObjectURL(img);

    if (typeof img === "string") {
      if (img.startsWith("http")) return img;
      return `${BASE_URL}${img}`;
    }

    return "";
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border max-w-4xl max-h-[90vh] overflow-hidden p-0 shadow-2xl">
        {/* HEADER */}
        <DialogHeader className="px-6 py-4 border-b border-border bg-secondary/30">
          <DialogTitle className="font-display text-2xl text-foreground flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <FileText className="w-5 h-5 text-white" />
            </div>
            {title}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col h-[calc(90vh-140px)]"
        >
          <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
            {sections.map((section, sectionIndex) => (
              <div
                key={section}
                className={sectionIndex > 0 ? "mt-8" : ""}
              >
                {sections.length > 1 && (
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-orange-500/50 to-transparent" />
                    <h3 className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
                      {section}
                    </h3>
                    <div className="h-px flex-1 bg-gradient-to-l from-orange-500/50 to-transparent" />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {groupedFields[section].map((field) => (
                    <div
                      key={field.name}
                      className={`space-y-2 ${
                        field.type === "textarea" ||
                        field.type === "image"
                          ? "md:col-span-2"
                          : ""
                      }`}
                    >
                      <Label className="text-foreground text-sm font-medium">
                        {field.label}{" "}
                        {field.required && (
                          <span className="text-orange-500 ml-1">
                            *
                          </span>
                        )}
                      </Label>

                      {field.type === "text" && (
                        <Input
                          value={formData[field.name] || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="bg-secondary/50 border-border h-11 focus:border-orange-500"
                        />
                      )}

                      {field.type === "textarea" && (
                        <Textarea
                          value={formData[field.name] || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="bg-secondary/50 border-border min-h-[100px] focus:border-orange-500"
                        />
                      )}

                      {/* ---------- MULTI IMAGE ---------- */}
                      {field.type === "image" && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mt-2">
                          {(formData[field.name] || []).map(
                            (img: any, idx: number) => (
                              <div
                                key={`${field.name}-${idx}`}
                                className="relative aspect-square border-2 border-border rounded-xl overflow-hidden group bg-secondary/20"
                              >
                                <img
                                  src={getPreviewSrc(img)}
                                  className="w-full h-full object-cover"
                                  alt="Preview"
                                />

                                <button
                                  type="button"
                                  onClick={() =>
                                    removeImage(field.name, idx)
                                  }
                                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            )
                          )}

                          <div
                            onClick={() =>
                              fileInputRefs.current[
                                field.name
                              ]?.click()
                            }
                            className="aspect-square border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/50 hover:border-orange-500 transition-all text-muted-foreground hover:text-orange-500"
                          >
                            <Plus className="w-6 h-6" />
                            <span className="text-[10px] font-bold uppercase mt-1">
                              Add More
                            </span>
                          </div>

                          <input
                            ref={(el) =>
                              (fileInputRefs.current[field.name] =
                                el)
                            }
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                field.name,
                                e.target.files
                              )
                            }
                          />
                        </div>
                      )}

                      {/* ---------- VIDEO ---------- */}
                      {field.type === "video" && (
                        <div
                          className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer bg-secondary/30"
                          onClick={() =>
                            fileInputRefs.current[
                              field.name
                            ]?.click()
                          }
                        >
                          <input
                            ref={(el) =>
                              (fileInputRefs.current[field.name] =
                                el)
                            }
                            type="file"
                            accept="video/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                field.name,
                                e.target.files
                              )
                            }
                          />

                          <Video className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                          <p className="text-sm font-medium">
                            Upload Video
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
            <Button
              variant="outline"
              onClick={onClose}
              type="button"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isLoading}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 shadow-lg shadow-orange-500/20 font-bold"
            >
              {isLoading && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
