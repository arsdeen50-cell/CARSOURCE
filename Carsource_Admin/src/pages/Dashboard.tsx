import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatsCard } from "@/components/admin/StatsCard";
import { DataTable } from "@/components/admin/DataTable";
import { Car, TrendingUp, Users, Eye, Wrench, FileCheck } from "lucide-react";

const recentCars = [
  { id: 1, name: "Porsche 911 GT3", brand: "Porsche", price: "$180,000", status: "Published" },
  { id: 2, name: "Lamborghini Huracán", brand: "Lamborghini", price: "$261,000", status: "Draft" },
  { id: 3, name: "Ferrari SF90", brand: "Ferrari", price: "$507,000", status: "Published" },
  { id: 4, name: "McLaren 720S", brand: "McLaren", price: "$299,000", status: "Review" },
  { id: 5, name: "Bentley Continental", brand: "Bentley", price: "$235,000", status: "Published" },
];

const columns = [
  { key: "name", label: "Car Name" },
  { key: "brand", label: "Brand" },
  { key: "price", label: "Price" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === "Published"
            ? "bg-success/20 text-success"
            : value === "Draft"
            ? "bg-muted text-muted-foreground"
            : "bg-warning/20 text-warning"
        }`}
      >
        {value}
      </span>
    ),
  },
];

const Dashboard = () => {
  return (
    <AdminLayout title="Dashboard" subtitle="Welcome back, Admin">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Luxury Cars"
          value={48}
          change="+12% from last month"
          changeType="positive"
          icon={Car}
        />
        <StatsCard
          title="Trending Models"
          value={15}
          change="+5 new this week"
          changeType="positive"
          icon={TrendingUp}
        />
        <StatsCard
          title="Total Views"
          value="24.5K"
          change="+18% engagement"
          changeType="positive"
          icon={Eye}
        />
        <StatsCard
          title="Inspections"
          value={32}
          change="8 pending review"
          changeType="neutral"
          icon={FileCheck}
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">
              Recent Additions
            </h3>
            <DataTable
              columns={columns}
              data={recentCars}
              onEdit={(row) => console.log("Edit", row)}
              onView={(row) => console.log("View", row)}
            />
          </div>
        </div>

        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full p-4 rounded-lg bg-secondary hover:bg-orange/10 border border-border hover:border-orange/30 transition-all flex items-center gap-3 group">
                <Car className="w-5 h-5 text-orange" />
                <span className="text-foreground group-hover:text-orange">Add New Car</span>
              </button>
              <button className="w-full p-4 rounded-lg bg-secondary hover:bg-orange/10 border border-border hover:border-orange/30 transition-all flex items-center gap-3 group">
                <Wrench className="w-5 h-5 text-orange" />
                <span className="text-foreground group-hover:text-orange">Technical Entry</span>
              </button>
              <button className="w-full p-4 rounded-lg bg-secondary hover:bg-orange/10 border border-border hover:border-orange/30 transition-all flex items-center gap-3 group">
                <Users className="w-5 h-5 text-orange" />
                <span className="text-foreground group-hover:text-orange">New Customer</span>
              </button>
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: "New car added", model: "Ferrari SF90", time: "2 hours ago" },
                { action: "Booking confirmed", model: "Porsche 911", time: "5 hours ago" },
                { action: "Content updated", model: "Technical Mastery", time: "1 day ago" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                  <div className="w-2 h-2 rounded-full bg-orange mt-2" />
                  <div>
                    <p className="text-sm text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.model} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
