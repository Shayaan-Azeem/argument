"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useCounterAnimation } from "@/hooks/use-counter-animation"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface AnimatedStatProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  className?: string
  highlight?: boolean
}

export function AnimatedStat({
  value,
  suffix = "",
  prefix = "",
  label,
  className,
  highlight = false,
}: AnimatedStatProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 })
  const animatedValue = useCounterAnimation(value, isVisible)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      ref={ref}
      className={cn(
        "border-3 border-foreground p-6 text-center transition-all duration-500 cursor-pointer relative overflow-hidden",
        highlight ? "bg-[var(--chart-3)]" : "bg-card",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        isHovered && "shadow-lg -translate-y-1",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn("absolute inset-0 transition-opacity duration-300", isHovered ? "opacity-100" : "opacity-0")}
        style={{
          background: highlight
            ? "radial-gradient(circle at center, var(--chart-3) 0%, transparent 70%)"
            : "radial-gradient(circle at center, var(--chart-2) 0%, transparent 70%)",
          opacity: isHovered ? 0.2 : 0,
        }}
      />
      <div
        className={cn(
          "font-mono text-4xl md:text-5xl font-bold mb-2 relative z-10 transition-transform duration-300",
          isHovered && "scale-110",
        )}
      >
        {prefix}
        <span className={cn("text-foreground inline-block", isVisible && "counter-flip")}>{animatedValue}</span>
        {suffix}
      </div>
      <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider relative z-10">{label}</div>
      <div
        className={cn(
          "absolute bottom-0 left-0 h-1 bg-[var(--chart-1)] transition-all duration-300",
          isHovered ? "w-full" : "w-0",
        )}
      />
    </div>
  )
}
