"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import { Users, Trash2, Loader2 } from "lucide-react";

import {
  getAllCustomers,
  deleteCustomer,
} from "@/api/customerApi";

const columns = [
  { key: "fullName", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "city", label: "City" },
  {
    key: "status",
    label: "Status",
    render: (v: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs ${
          v === "VIP"
            ? "bg-orange/20 text-orange"
            : "bg-success/20 text-success"
        }`}
      >
        {v}
      </span>
    ),
  },
];

export default function CustomerDetails() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllCustomers();
      setCustomers(data || []);
    } catch (err) {
      console.error("Load failed:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (row: any) => {
    if (!confirm(`Delete ${row.fullName}?`)) return;

    await deleteCustomer(row._id);
    loadData();
  };

  return (
    <AdminLayout
      title="Customer Details"
      subtitle="Registered users"
    >
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <StatBox label="Total" value={customers.length} />
        <StatBox
          label="VIP"
          value={customers.filter((c) => c.status === "VIP").length}
        />
        <StatBox label="Active" value={customers.length} />
      </div>

      <div className="border rounded-xl p-6 min-h-[300px] relative">
        {loading ? (
          <div className="absolute inset-0 flex justify-center items-center">
            <Loader2 className="animate-spin w-6 h-6" />
          </div>
        ) : (
          <DataTable
            columns={[
              ...columns,
              {
                key: "actions",
                label: "Actions",
                render: (_: any, row: any) => (
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(row)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                ),
              },
            ]}
            data={customers}
          />
        )}
      </div>
    </AdminLayout>
  );
}

const StatBox = ({ label, value }: any) => (
  <div className="border rounded-xl p-4">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);
