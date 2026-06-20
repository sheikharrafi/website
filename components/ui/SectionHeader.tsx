import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export interface SectionHeaderProps {
  label: string;
  heading: string;
  highlightWord?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function SectionHeader({
  label,
  heading,
  highlightWord,
  description,
  action,
  className,
}: SectionHeaderProps) {
  const renderHeading = () => {
    if (!highlightWord) {
      return heading;
    }

    const parts = heading.split(highlightWord);
    if (parts.length === 1) {
      return heading;
    }

    return (
      <>
        {parts[0]}
        <span className="text-gradient-purple">{highlightWord}</span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10", className)}>
      <div>
        <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-2 block">
          {label}
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
          {renderHeading()}
        </h2>
        {description && (
          <p className="mt-2 text-text-muted max-w-2xl">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
