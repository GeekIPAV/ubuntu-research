import { ReactNode } from "react";

interface WidgetCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function WidgetCard({ title, description, icon, children, className = "" }: WidgetCardProps) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
      {children}
    </div>
  );
}
