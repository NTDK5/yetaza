import { cn } from "@/lib/utils"

/** Concentric terracotta rings (Figma about / pre-contact decor). */
export function TerracottaArcRings({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-full w-full", className)}
      viewBox="0 0 785 664"
      fill="none"
      aria-hidden
    >
      <path
        d="M396.588 64.8191C607.074 64.8191 777.491 198.944 777.491 364.16C777.49 529.376 607.074 663.5 396.588 663.5C186.103 663.5 15.6861 529.375 15.6859 364.16C15.6859 198.944 186.103 64.8192 396.588 64.8191Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeOpacity="0.55"
      />
      <path
        d="M392.5 0.500004C609.099 0.500004 784.5 142.659 784.5 317.812C784.5 492.965 609.099 635.124 392.5 635.124C175.901 635.124 0.5 492.965 0.5 317.812C0.500285 142.659 175.901 0.500004 392.5 0.500004Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeOpacity="0.55"
      />
    </svg>
  )
}
