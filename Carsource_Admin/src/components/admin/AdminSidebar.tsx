import { useState } from "react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  TrendingUp,
  Wrench,
  Sparkles,
  Rocket,
  MessageSquare,
  AlertCircle,
  Users,
  Calendar,
  Phone,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Luxury Cars", url: "/luxury-cars", icon: Car },
  // { title: "Trending Cars", url: "/trending", icon: TrendingUp },
  { title: "Technical Mastery", url: "/technical", icon: Wrench },
  { title: "Spatial Identity", url: "/spatial", icon: Sparkles },
  { title: "New Models", url: "/new-models", icon: Rocket },
  { title: "Services", url: "/services", icon: Settings },
  { title: "Client Reviews", url: "/reviews", icon: MessageSquare },
  { title: "Priority", url: "/priority", icon: AlertCircle },
  { title: "Customers", url: "/customers", icon: Users },
  { title: "Bookings", url: "/bookings", icon: Calendar },
  { title: "Contacts", url: "/contacts", icon: Phone },
  
];

export function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-out",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-20 items-center justify-between px-6 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <img src={logo} alt="CarSource.in" className="h-8 object-contain brightness-0 invert" />
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 rounded-lg gradient-orange flex items-center justify-center mx-auto">
            <Car className="w-6 h-6 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-24 w-6 h-6 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-muted transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Navigation */}
      <nav className="mt-6 px-3 overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-hide">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <li key={item.title}>
                <NavLink
                  to={item.url}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    "hover:bg-sidebar-accent text-sidebar-foreground",
                    collapsed && "justify-center px-3"
                  )}
                  activeClassName="bg-sidebar-accent text-orange border-l-2 border-orange"
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 flex-shrink-0",
                      isActive ? "text-orange" : "text-muted-foreground"
                    )}
                  />
                  {!collapsed && (
                    <span className={cn("font-medium text-sm", isActive && "text-orange")}>
                      {item.title}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <p className="text-xs text-muted-foreground">Version 1.0.0</p>
            <p className="text-xs text-orange mt-1">Premium Admin</p>
          </div>
        </div>
      )}
    </aside>
  );
}
