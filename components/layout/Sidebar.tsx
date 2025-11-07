"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Database, 
  Shield, 
  FileText, 
  AlertTriangle, 
  ArrowRightLeft,
  Settings,
  PieChart,
  MapPin
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Data Quality", href: "/data-quality", icon: Database },
  { name: "Controls Testing", href: "/controls", icon: Shield },
  { name: "Journal Entries", href: "/journal-entries", icon: FileText },
  { name: "Anomaly Detection", href: "/anomalies", icon: AlertTriangle },
  { name: "OTC / PTP", href: "/otc-ptp", icon: ArrowRightLeft },
  { name: "Geography", href: "/geography", icon: MapPin },
  { name: "Admin", href: "/admin", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center shadow-lg">
            <PieChart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Audit Analytics
            </h1>
          </div>
        </div>
        <p className="text-slate-400 text-sm ml-13">AuditFlow Platform</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-primary-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-xs text-slate-400 mb-1">Current Period</p>
          <p className="text-sm font-semibold">FY 2025 - Q4</p>
        </div>
      </div>
    </div>
  );
}
