"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  maxValue?: number
  label?: string
  color?: "red" | "blue" | "yellow"
  showPercentage?: boolean
  className?: string
}

export function ProgressBar({
  value,
  maxValue = 100,
  label,
  color = "red",
  showPercentage = true,
  className,
}: ProgressBarProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 })
  const percentage = (value / maxValue) * 100

  const colorClass = {
    red: "bg-[var(--chart-1)]",
    blue: "bg-[var(--chart-2)]",
    yellow: "bg-[var(--chart-3)]",
  }[color]

  return (
    <div ref={ref} className={cn("w-full", className)}>
      {label && (
        <div className="flex justify-between mb-2">
          <span className="font-mono text-sm font-bold">{label}</span>
          {showPercentage && <span className="font-mono text-sm font-bold">{value}%</span>}
        </div>
      )}
      <div className="h-4 bg-muted border-2 border-foreground overflow-hidden">
        <div
          className={cn("h-full transition-all duration-1000 ease-out", colorClass)}
          style={{ width: isVisible ? `${percentage}%` : "0%" }}
        />
      </div>
    </div>
  )
}
