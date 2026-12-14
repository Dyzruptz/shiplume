import { cn } from "@/frontend/lib/utils";

/**
 * Concept B signature logo: editorial serif "Shiplume" wordmark paired with
 * a slanted cut-paper quill/plume feather (inherits text color cleanly).
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-serif font-bold tracking-tight", className)}>
      <span>Shiplume</span>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="shrink-0 -mt-0.5"
      >
        {/* Slanted plume feather silhouette */}
        <path
          d="M20.2 3.8C15.4 4.1 10.6 7.4 8.3 12.1L6.2 16.4L4.2 20.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M20.2 3.8C19.6 8.8 16.5 13.4 11.7 15.6C9.9 16.4 8.1 16.6 6.4 16.3C6.8 14.3 7.5 12.3 8.8 10.5C11.4 6.8 15.6 4.2 20.2 3.8Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        {/* Subtle feather notches */}
        <path
          d="M14.2 8.2L11.6 9.8M11.6 11.5L9.1 13.1"
          stroke="var(--background)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
