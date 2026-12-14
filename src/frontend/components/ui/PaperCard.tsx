import type { ReactNode } from "react";
import { cn } from "@/frontend/lib/utils";

type Props = {
  children: ReactNode;
  stacked?: boolean;
  className?: string;
};

export function PaperCard({ children, stacked = false, className }: Props) {
  return (
    <div className={cn("paper-card rounded-2xl p-5", stacked && "paper-stack", className)}>
      {children}
    </div>
  );
}
