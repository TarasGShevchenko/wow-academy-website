import { Camera } from 'lucide-react'

interface PhotoPlaceholderProps {
  label: string
  className?: string
}

// Stand-in until the school's photos arrive: swap for next/image with the same box.
// Stripes and icon take the text color, so set it with a text-* class.
export function PhotoPlaceholder({ label, className = '' }: PhotoPlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,currentColor_0_1px,transparent_1px_14px)] opacity-15" />
      <Camera className="relative size-8 opacity-60" strokeWidth={1.5} />
      <span className="relative px-4 text-center text-xs font-semibold tracking-wider uppercase opacity-70">
        {label}
      </span>
    </div>
  )
}
