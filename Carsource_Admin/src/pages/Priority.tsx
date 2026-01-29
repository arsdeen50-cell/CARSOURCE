import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { Button } from "@/components/ui/button";
import { Plus, AlertCircle, Clock, CheckCircle } from "lucide-react";

const priorities = [
  { id: 1, task: "Ferrari SF90 Delivery", client: "Rahul Sharma", priority: "High", deadline: "2024-01-20", status: "In Progress", notes: "Final documentation pending" },
  { id: 2, task: "Porsche 911 Inspection", client: "Amit Verma", priority: "Urgent", deadline: "2024-01-18", status: "Pending", notes: "Customer waiting for report" },
  { id: 3, task: "Bentley GT Customization", client: "Priya Patel", priority: "Medium", deadline: "2024-01-25", status: "In Progress", notes: "Interior work ongoing" },
  { id: 4, task: "McLaren 720S Registration", client: "Vikram Singh", priority: "High", deadline: "2024-01-22", status: "Completed", notes: "Registration done" },
  { id: 5, task: "Lamborghini Insurance", client: "Sneha Gupta", priority: "Medium", deadline: "2024-01-30", status: "Pending", notes: "Waiting for documents" },
];

const columns = [
  { key: "task", label: "Task" },
  { key: "client", label: "Client" },
  {
    key: "priority",
    label: "Priority",
    render: (value: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
          value === "Urgent"
            ? "bg-destructive/20 text-destructive"
            : value === "High"
            ? "bg-orange/20 text-orange"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {value === "Urgent" && <AlertCircle className="w-3 h-3" />}
        {value}
      </span>
    ),
  },
  { key: "deadline", label: "Deadline" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
          value === "Completed"
            ? "bg-success/20 text-success"
            : value === "In Progress"
            ? "bg-orange/20 text-orange"
            : "bg-warning/20 text-warning"
        }`}
      >
        {value === "Completed" && <CheckCircle className="w-3 h-3" />}
        {value === "In Progress" && <Clock className="w-3 h-3" />}
        {value}
      </span>
    ),
  },
  { key: "notes", label: "Notes" },
];

const formFields = [
  { name: "task", label: "Task Name", type: "text" as const, placeholder: "Enter task description", required: true },
  { name: "client", label: "Client Name", type: "text" as const, placeholder: "Enter client name", required: true },
  { name: "priority", label: "Priority Level", type: "text" as const, placeholder: "Urgent / High / Medium / Low", required: true },
  { name: "deadline", label: "Deadline", type: "text" as const, placeholder: "YYYY-MM-DD", required: true },
  { name: "status", label: "Status", type: "text" as const, placeholder: "Pending / In Progress / Completed" },
  { name: "notes", label: "Notes", type: "textarea" as const, placeholder: "Additional details..." },
];

const Priority = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AdminLayout title="Priority Tasks" subtitle="Manage urgent and high-priority tasks">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4">
          <div className="flex items-center gap-2 text-destructive mb-1">
            <AlertCircle className="w-4 h-4" />
            <p className="text-sm">Urgent</p>
          </div>
          <p className="text-2xl font-bold text-foreground">3</p>
        </div>
        <div className="rounded-xl border border-orange/30 bg-orange/10 p-4">
          <p className="text-muted-foreground text-sm">High Priority</p>
          <p className="text-2xl font-bold text-foreground">8</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">In Progress</p>
          <p className="text-2xl font-bold text-foreground">12</p>
        </div>
        <div className="rounded-xl border border-success/30 bg-success/10 p-4">
          <p className="text-muted-foreground text-sm">Completed Today</p>
          <p className="text-2xl font-bold text-success">5</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">All Priority Tasks</h3>
        <Button onClick={() => setIsModalOpen(true)} className="gradient-orange text-primary-foreground hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Priority Table */}
      <div className="rounded-xl border border-border bg-card p-6">
        <DataTable
          columns={columns}
          data={priorities}
          onEdit={(row) => console.log("Edit", row)}
          onDelete={(row) => console.log("Delete", row)}
        />
      </div>

      {/* Add Modal */}
      <FormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Priority Task"
        fields={formFields}
        onSubmit={(data) => console.log("Submit", data)}
      />
    </AdminLayout>
  );
};

export default Priority;
