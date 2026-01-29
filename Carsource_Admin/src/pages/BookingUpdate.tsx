import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, Car } from "lucide-react";

const bookings = [
  { id: 1, bookingId: "BK001", customer: "Rahul Sharma", carModel: "Ferrari SF90", bookingDate: "2024-01-15", deliveryDate: "2024-01-25", amount: "₹5.2 Cr", status: "Confirmed" },
  { id: 2, bookingId: "BK002", customer: "Priya Patel", carModel: "Porsche 911 GT3", bookingDate: "2024-01-12", deliveryDate: "2024-01-20", amount: "₹1.8 Cr", status: "Delivered" },
  { id: 3, bookingId: "BK003", customer: "Amit Verma", carModel: "Lamborghini Huracán", bookingDate: "2024-01-10", deliveryDate: "2024-02-01", amount: "₹3.5 Cr", status: "Processing" },
  { id: 4, bookingId: "BK004", customer: "Sneha Gupta", carModel: "Bentley Continental", bookingDate: "2024-01-08", deliveryDate: "2024-01-18", amount: "₹2.8 Cr", status: "Confirmed" },
  { id: 5, bookingId: "BK005", customer: "Vikram Singh", carModel: "McLaren 720S", bookingDate: "2024-01-05", deliveryDate: "2024-01-15", amount: "₹4.1 Cr", status: "Cancelled" },
];

const columns = [
  { key: "bookingId", label: "Booking ID" },
  { key: "customer", label: "Customer" },
  { key: "carModel", label: "Car Model" },
  { key: "bookingDate", label: "Booking Date" },
  { key: "deliveryDate", label: "Delivery Date" },
  { key: "amount", label: "Amount" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === "Delivered"
            ? "bg-success/20 text-success"
            : value === "Confirmed"
            ? "bg-orange/20 text-orange"
            : value === "Processing"
            ? "bg-warning/20 text-warning"
            : "bg-destructive/20 text-destructive"
        }`}
      >
        {value}
      </span>
    ),
  },
];

const formFields = [
  { name: "customer", label: "Customer Name", type: "text" as const, placeholder: "Select or enter customer", required: true },
  { name: "customerPhone", label: "Customer Phone", type: "text" as const, placeholder: "+91 XXXXX XXXXX", required: true },
  { name: "carModel", label: "Car Model", type: "text" as const, placeholder: "e.g., Ferrari SF90", required: true },
  { name: "carVariant", label: "Variant/Spec", type: "text" as const, placeholder: "e.g., Spider, Coupe" },
  { name: "color", label: "Car Color", type: "text" as const, placeholder: "e.g., Rosso Corsa, Black" },
  { name: "bookingDate", label: "Booking Date", type: "text" as const, placeholder: "YYYY-MM-DD", required: true },
  { name: "expectedDelivery", label: "Expected Delivery", type: "text" as const, placeholder: "YYYY-MM-DD" },
  { name: "amount", label: "Booking Amount", type: "text" as const, placeholder: "₹XX,XX,XXX", required: true },
  { name: "advancePaid", label: "Advance Paid", type: "text" as const, placeholder: "₹XX,XX,XXX" },
  { name: "notes", label: "Special Requests", type: "textarea" as const, placeholder: "Any customization or special requests..." },
];

const BookingUpdate = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AdminLayout title="Booking Updates" subtitle="Track and manage car bookings">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Calendar className="w-4 h-4" />
            <p className="text-sm">Total Bookings</p>
          </div>
          <p className="text-2xl font-bold text-foreground">156</p>
        </div>
        <div className="rounded-xl border border-orange/30 bg-orange/10 p-4">
          <p className="text-muted-foreground text-sm">Pending Delivery</p>
          <p className="text-2xl font-bold text-foreground">23</p>
        </div>
        <div className="rounded-xl border border-success/30 bg-success/10 p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Car className="w-4 h-4" />
            <p className="text-sm">Delivered</p>
          </div>
          <p className="text-2xl font-bold text-success">128</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">This Month Revenue</p>
          <p className="text-2xl font-bold text-foreground">₹45.2 Cr</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">All Bookings</h3>
        <Button onClick={() => setIsModalOpen(true)} className="gradient-orange text-primary-foreground hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          New Booking
        </Button>
      </div>

      {/* Booking Table */}
      <div className="rounded-xl border border-border bg-card p-6">
        <DataTable
          columns={columns}
          data={bookings}
          onEdit={(row) => console.log("Edit", row)}
          onDelete={(row) => console.log("Delete", row)}
        />
      </div>

      {/* Add Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="New Booking"
        fields={formFields}
        onSubmit={(data) => console.log("Submit", data)}
      />
    </AdminLayout>
  );
};

export default BookingUpdate;
