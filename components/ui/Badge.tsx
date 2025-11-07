interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
  size?: "sm" | "md" | "lg";
}

const variantClasses = {
  success: "bg-success-100 text-success-700 border-success-200",
  warning: "bg-warning-100 text-warning-700 border-warning-200",
  danger: "bg-danger-100 text-danger-700 border-danger-200",
  info: "bg-primary-100 text-primary-700 border-primary-200",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
  lg: "px-3 py-1.5 text-base",
};

export default function Badge({ children, variant = "neutral", size = "md" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
}
