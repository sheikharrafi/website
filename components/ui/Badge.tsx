import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  color: string;
  variant?: "filled" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

const sizeStyles: Record<string, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export default function Badge({
  children,
  color,
  variant = "subtle",
  size = "sm",
  className,
}: BadgeProps) {
  const style =
    variant === "filled"
      ? { backgroundColor: color, color: "#ffffff" }
      : { backgroundColor: `${color}33`, color: color };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        sizeStyles[size],
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}
