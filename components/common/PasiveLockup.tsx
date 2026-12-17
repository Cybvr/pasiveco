import { cn } from "@/lib/utils"

/**
 * Pasive logo lockup: icon, PASIVE wordmark, and "BY VISUALCNS" underneath.
 * Everything is sized in em, so set the size with a text-* class (default text-2xl).
 */
export default function PasiveLockup({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center text-2xl", className)} aria-label="Pasive by VisualCNS">
      <img src="/images/logo.svg" alt="" className="h-[1em] w-[1em]" />
      <span className="ml-[0.333em] flex flex-col leading-none">
        <span className="font-chunko leading-none">PASIVE</span>
        <span className="-mt-[0.44em] text-[0.375em] font-semibold leading-none tracking-widest opacity-70">BY VISUALCNS</span>
      </span>
    </span>
  )
}
