import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ContentCard } from "@/components/admin/ContentCard";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const trendingCars = [
  {
    id: 1,
    title: "2024 Porsche Taycan Turbo S",
    subtitle: "Electric performance redefined",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800",
    video: "https://example.com/video1.mp4",
    tags: ["Electric", "Trending", "2024"],
    views: "125K",
  },
  {
    id: 2,
    title: "Rimac Nevera",
    subtitle: "The fastest production car ever",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800",
    video: "https://example.com/video2.mp4",
    tags: ["Hypercar", "Electric", "Record"],
    views: "89K",
  },
  {
    id: 3,
    title: "Mercedes-AMG One",
    subtitle: "F1 technology for the road",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    video: "https://example.com/video3.mp4",
    tags: ["F1", "Hybrid", "Limited"],
    views: "234K",
  },
  {
    id: 4,
    title: "Aston Martin Valkyrie",
    subtitle: "Born from Formula 1",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
    video: "https://example.com/video4.mp4",
    tags: ["Track", "Limited", "V12"],
    views: "156K",
  },
];

const formFields = [
  { name: "title", label: "Car Title", type: "text" as const, placeholder: "Enter car title", required: true },
  { name: "subtitle", label: "Subtitle", type: "text" as const, placeholder: "Short tagline" },
  { name: "image", label: "Thumbnail Image", type: "image" as const, required: true },
  { name: "video", label: "Video Content", type: "video" as const },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Full description..." },
];

const TrendingCars = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AdminLayout title="Trending Cars" subtitle="Manage trending vehicles with video content">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Videos", value: "24" },
          { label: "Total Views", value: "604K" },
          { label: "This Week", value: "+12%" },
          { label: "Engagement", value: "8.5%" },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-xl bg-card border border-border">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-display font-bold text-gold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-gold/10 text-gold">
            <Play className="w-3 h-3 mr-1" /> {trendingCars.length} Videos
          </Badge>
        </div>

        <Button onClick={() => setIsModalOpen(true)} className="gradient-gold text-primary-foreground hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Add Trending Car
        </Button>
      </div>

      {/* Cars Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {trendingCars.map((car) => (
          <div key={car.id} className="relative">
            <ContentCard
              title={car.title}
              subtitle={car.subtitle}
              image={car.image}
              video={car.video}
              tags={car.tags}
              onEdit={() => console.log("Edit", car)}
              onDelete={() => console.log("Delete", car)}
            />
            <div className="absolute top-3 left-3 px-2 py-1 rounded bg-background/80 backdrop-blur-sm">
              <span className="text-xs text-gold font-medium">{car.views} views</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Trending Car"
        fields={formFields}
        onSubmit={(data) => console.log("Submit", data)}
      />
    </AdminLayout>
  );
};

export default TrendingCars;
