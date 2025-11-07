import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral" | "warning";
  icon: LucideIcon;
  gradient: "primary" | "accent" | "success" | "warning" | "danger";
}

const gradientClasses = {
  primary: "gradient-primary",
  accent: "gradient-accent",
  success: "gradient-success",
  warning: "gradient-warning",
  danger: "gradient-danger",
};

export default function KPICard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  gradient,
}: KPICardProps) {
  const changeColors = {
    positive: "text-success-600 bg-success-50",
    negative: "text-danger-600 bg-danger-50",
    neutral: "text-slate-600 bg-slate-50",
    warning: "text-warning-600 bg-warning-50",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 card-hover">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 mb-2">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mb-2">{value}</p>
          {change && (
            <span
              className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${changeColors[changeType]}`}
            >
              {change}
            </span>
          )}
        </div>
        <div className={`${gradientClasses[gradient]} p-3 rounded-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
