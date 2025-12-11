"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useCounterAnimation } from "@/hooks/use-counter-animation"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface BarData {
  label: string
  value: number
  color?: string
}

interface AnimatedBarChartProps {
  title: string
  data: BarData[]
  maxValue?: number
  showPercentage?: boolean
  className?: string
  horizontal?: boolean
}

function AnimatedBar({
  label,
  value,
  maxValue,
  color,
  isVisible,
  showPercentage,
  horizontal,
  index,
  isHovered,
  onHover,
}: BarData & {
  maxValue: number
  isVisible: boolean
  showPercentage?: boolean
  horizontal?: boolean
  index: number
  isHovered: boolean
  onHover: (hovered: boolean) => void
}) {
  const animatedValue = useCounterAnimation(value, isVisible)
  const percentage = (value / maxValue) * 100

  if (horizontal) {
    return (
      <div
        className="flex items-center gap-4 group cursor-pointer"
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
      >
        <div className="w-24 text-sm font-medium text-right shrink-0">{label}</div>
        <div className="flex-1 h-8 bg-muted border-2 border-foreground relative overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-1000 ease-out relative overflow-hidden",
              isHovered && "brightness-110",
            )}
            style={{
              width: isVisible ? `${percentage}%` : "0%",
              backgroundColor: color || "var(--chart-1)",
              transitionDelay: `${index * 150}ms`,
            }}
          >
            {/* Shimmer overlay */}
            <div
              className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{
                animationDelay: `${index * 150 + 1000}ms`,
                animationDuration: "1.5s",
                animationIterationCount: 1,
              }}
            />
          </div>
        </div>
        <div
          className={cn(
            "w-16 text-right font-mono font-bold transition-all duration-200",
            isHovered && "scale-110 text-[var(--chart-1)]",
          )}
        >
          {showPercentage ? `${animatedValue}%` : animatedValue}
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col items-center gap-2 group cursor-pointer"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <div
        className={cn(
          "font-mono font-bold text-lg transition-all duration-200",
          isHovered && "scale-110 text-[var(--chart-1)]",
        )}
      >
        {showPercentage ? `${animatedValue}%` : animatedValue}
      </div>
      <div className="w-full h-40 bg-muted border-2 border-foreground relative overflow-hidden">
        <div
          className={cn(
            "absolute bottom-0 w-full transition-all duration-1000 ease-out",
            isHovered && "brightness-110",
          )}
          style={{
            height: isVisible ? `${percentage}%` : "0%",
            backgroundColor: color || "var(--chart-1)",
            transitionDelay: `${index * 150}ms`,
          }}
        />
      </div>
      <div className="text-sm font-medium text-center">{label}</div>
    </div>
  )
}

export function AnimatedBarChart({
  title,
  data,
  maxValue,
  showPercentage = false,
  className,
  horizontal = false,
}: AnimatedBarChartProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const max = maxValue || Math.max(...data.map((d) => d.value)) * 1.1

  return (
    <div ref={ref} className={cn("border-3 border-foreground bg-card p-6 shadow-md", className)}>
      <h4 className="font-mono text-sm font-bold uppercase tracking-wider mb-6">{title}</h4>

      <div
        className={cn(
          horizontal ? "flex flex-col gap-4" : "grid gap-4",
          !horizontal && `grid-cols-${Math.min(data.length, 4)}`,
        )}
        style={!horizontal ? { gridTemplateColumns: `repeat(${Math.min(data.length, 4)}, 1fr)` } : undefined}
      >
        {data.map((item, index) => (
          <AnimatedBar
            key={item.label}
            {...item}
            maxValue={max}
            isVisible={isVisible}
            showPercentage={showPercentage}
            horizontal={horizontal}
            index={index}
            isHovered={hoveredIndex === index}
            onHover={(hovered) => setHoveredIndex(hovered ? index : null)}
          />
        ))}
      </div>
    </div>
  )
}
