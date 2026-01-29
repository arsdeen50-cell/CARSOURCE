"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  MessageSquare,
  Trash2,
} from "lucide-react";

import {
  getAllContacts,
  deleteContact,
} from "@/api/contactApi";

const columns = [
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "subject", label: "Subject" },
  {
    key: "createdAt",
    label: "Date",
    render: (v: string) =>
      new Date(v).toLocaleDateString(),
  },
  {
    key: "status",
    label: "Status",
    render: () => (
      <span className="px-2 py-1 rounded-full text-xs bg-warning/20 text-warning">
        Pending
      </span>
    ),
  },
];

export default function ContactDetails() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllContacts();
      setContacts(data || []);
    } catch (err) {
      console.error("Load contacts failed:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const handleDelete = async (row: any) => {
    if (!confirm(`Delete inquiry from ${row.name}?`))
      return;

    try {
      await deleteContact(row._id);
      loadContacts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout
      title="Contact Details"
      subtitle="Customer inquiries & leads"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatBox
          label="Total Inquiries"
          value={contacts.length}
          icon={<MessageSquare className="w-4 h-4" />}
        />

        <StatBox
          label="Pending"
          value={contacts.length}
        />

        <StatBox
          label="Responded"
          value={0}
          icon={<Mail className="w-4 h-4" />}
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card p-6">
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
                  onClick={() =>
                    handleDelete(row)
                  }
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              ),
            },
          ]}
          data={contacts}
        />
      </div>
    </AdminLayout>
  );
}

const StatBox = ({ label, value, icon }: any) => (
  <div className="rounded-xl border border-border bg-card p-4">
    <div className="flex items-center gap-2 text-muted-foreground mb-1">
      {icon}
      <p className="text-sm">{label}</p>
    </div>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);
