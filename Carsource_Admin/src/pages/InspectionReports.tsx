import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { FormModal } from "@/components/admin/FormModal";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import { Plus, FileCheck, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const inspectionReports = [
  {
    id: 1,
    carModel: "Ferrari SF90 Stradale",
    inspectionDate: "2024-01-15",
    inspector: "John Smith",
    status: "Passed",
    score: 98,
    notes: "Excellent condition, minor wear on brake pads",
  },
  {
    id: 2,
    carModel: "Lamborghini Huracán EVO",
    inspectionDate: "2024-01-14",
    status: "Pending",
    inspector: "Sarah Johnson",
    score: null,
    notes: "Awaiting final review",
  },
  {
    id: 3,
    carModel: "Porsche 911 GT3 RS",
    inspectionDate: "2024-01-13",
    status: "Passed",
    inspector: "Mike Davis",
    score: 95,
    notes: "All systems functional, recommended tire rotation",
  },
  {
    id: 4,
    carModel: "McLaren 720S",
    inspectionDate: "2024-01-12",
    status: "Issues Found",
    inspector: "Emily Brown",
    score: 72,
    notes: "Suspension alignment needed, minor oil leak detected",
  },
  {
    id: 5,
    carModel: "Bentley Continental GT",
    inspectionDate: "2024-01-11",
    status: "Passed",
    inspector: "John Smith",
    score: 99,
    notes: "Perfect condition, ready for delivery",
  },
];

const columns = [
  { key: "carModel", label: "Car Model" },
  { key: "inspectionDate", label: "Date" },
  { key: "inspector", label: "Inspector" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => {
      const statusConfig = {
        Passed: { icon: CheckCircle, color: "bg-success/20 text-success" },
        Pending: { icon: Clock, color: "bg-warning/20 text-warning" },
        "Issues Found": { icon: AlertTriangle, color: "bg-destructive/20 text-destructive" },
      };
      const config = statusConfig[value as keyof typeof statusConfig];
      const Icon = config?.icon || CheckCircle;
      return (
        <Badge className={config?.color || ""}>
          <Icon className="w-3 h-3 mr-1" />
          {value}
        </Badge>
      );
    },
  },
  {
    key: "score",
    label: "Score",
    render: (value: number | null) =>
      value ? (
        <span className={`font-bold ${value >= 90 ? "text-success" : value >= 70 ? "text-warning" : "text-destructive"}`}>
          {value}/100
        </span>
      ) : (
        <span className="text-muted-foreground">-</span>
      ),
  },
];

const formFields = [
  { name: "carModel", label: "Car Model", type: "text" as const, placeholder: "Select or enter car model", required: true },
  { name: "inspectionDate", label: "Inspection Date", type: "text" as const, placeholder: "YYYY-MM-DD", required: true },
  { name: "inspector", label: "Inspector Name", type: "text" as const, placeholder: "Enter inspector name", required: true },
  { name: "score", label: "Score (0-100)", type: "number" as const, placeholder: "Enter score" },
  { name: "notes", label: "Inspection Notes", type: "textarea" as const, placeholder: "Detailed notes about the inspection..." },
];

const InspectionReports = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { label: "Total Inspections", value: inspectionReports.length, icon: FileCheck },
    { label: "Passed", value: inspectionReports.filter((r) => r.status === "Passed").length, icon: CheckCircle },
    { label: "Pending", value: inspectionReports.filter((r) => r.status === "Pending").length, icon: Clock },
    { label: "Issues Found", value: inspectionReports.filter((r) => r.status === "Issues Found").length, icon: AlertTriangle },
  ];

  return (
    <AdminLayout title="Inspection Reports" subtitle="Vehicle inspection and quality control">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="p-4 rounded-xl bg-card border border-border flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
              <stat.icon className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-semibold text-foreground">All Reports</h3>
        <Button onClick={() => setIsModalOpen(true)} className="gradient-gold text-primary-foreground hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          New Inspection
        </Button>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={inspectionReports}
        onEdit={(row) => console.log("Edit", row)}
        onDelete={(row) => console.log("Delete", row)}
        onView={(row) => console.log("View", row)}
      />

      {/* Add Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="New Inspection Report"
        fields={formFields}
        onSubmit={(data) => console.log("Submit", data)}
      />
    </AdminLayout>
  );
};

export default InspectionReports;
