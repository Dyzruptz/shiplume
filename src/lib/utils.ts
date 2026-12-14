import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names safely (same helper shadcn/ui uses). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
