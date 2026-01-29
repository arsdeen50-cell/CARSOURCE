import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Star } from "lucide-react";

const reviews = [
  { id: 1, clientName: "Rahul Sharma", carModel: "Porsche 911 GT3", rating: 5, review: "Absolutely amazing experience! The car exceeded all my expectations.", date: "2024-01-15", status: "Published" },
  { id: 2, clientName: "Priya Patel", carModel: "Ferrari SF90", rating: 5, review: "Best luxury car purchase experience. Team was very professional.", date: "2024-01-12", status: "Published" },
  { id: 3, clientName: "Amit Verma", carModel: "Lamborghini Huracán", rating: 4, review: "Great car and service. Minor delay in delivery but worth the wait.", date: "2024-01-10", status: "Pending" },
  { id: 4, clientName: "Sneha Gupta", carModel: "Bentley Continental", rating: 5, review: "Exceptional service and attention to detail. Highly recommend!", date: "2024-01-08", status: "Published" },
  { id: 5, clientName: "Vikram Singh", carModel: "McLaren 720S", rating: 4, review: "Amazing car! The team helped me find the perfect specification.", date: "2024-01-05", status: "Pending" },
];

const columns = [
  { key: "clientName", label: "Client Name" },
  { key: "carModel", label: "Car Model" },
  {
    key: "rating",
    label: "Rating",
    render: (value: number) => (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < value ? "fill-orange text-orange" : "text-muted-foreground"}`}
          />
        ))}
      </div>
    ),
  },
  { key: "date", label: "Date" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === "Published"
            ? "bg-success/20 text-success"
            : "bg-warning/20 text-warning"
        }`}
      >
        {value}
      </span>
    ),
  },
];

const formFields = [
  { name: "clientName", label: "Client Name", type: "text" as const, placeholder: "Enter client name", required: true },
  { name: "clientEmail", label: "Client Email", type: "text" as const, placeholder: "client@email.com" },
  { name: "clientPhone", label: "Phone Number", type: "text" as const, placeholder: "+91 XXXXX XXXXX" },
  { name: "carModel", label: "Car Model", type: "text" as const, placeholder: "e.g., Ferrari SF90", required: true },
  { name: "rating", label: "Rating (1-5)", type: "text" as const, placeholder: "5", required: true },
  { name: "review", label: "Review", type: "textarea" as const, placeholder: "Write the client review...", required: true },
  { name: "clientImage", label: "Client Photo", type: "image" as const },
];

const ClientReviews = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AdminLayout title="Client Reviews" subtitle="Manage customer testimonials and feedback">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">Total Reviews</p>
          <p className="text-2xl font-bold text-foreground">128</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">Average Rating</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold text-foreground">4.8</p>
            <Star className="w-5 h-5 fill-orange text-orange" />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">Published</p>
          <p className="text-2xl font-bold text-success">98</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">Pending</p>
          <p className="text-2xl font-bold text-warning">30</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">All Reviews</h3>
        <Button onClick={() => setIsModalOpen(true)} className="gradient-orange text-primary-foreground hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Add Review
        </Button>
      </div>

      {/* Reviews Table */}
      <div className="rounded-xl border border-border bg-card p-6">
        <DataTable
          columns={columns}
          data={reviews}
          onEdit={(row) => console.log("Edit", row)}
          onDelete={(row) => console.log("Delete", row)}
        />
      </div>

      {/* Add Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Client Review"
        fields={formFields}
        onSubmit={(data) => console.log("Submit", data)}
      />
    </AdminLayout>
  );
};

export default ClientReviews;
