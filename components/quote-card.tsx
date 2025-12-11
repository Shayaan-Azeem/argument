"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface QuoteCardProps {
  quote: string
  className?: string
  index?: number
}

export function QuoteCard({ quote, className, index = 0 }: QuoteCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      ref={ref}
      className={cn(
        "border-3 border-foreground bg-card shadow-md transition-all duration-700 cursor-pointer",
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0",
        isHovered && "shadow-lg translate-x-1",
        className,
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex">
        <div
          className={cn("shrink-0 transition-all duration-300", isHovered ? "w-4" : "w-2")}
          style={{
            background: isHovered
              ? "linear-gradient(180deg, var(--chart-1), var(--chart-2), var(--chart-3))"
              : "var(--chart-1)",
          }}
        />
        <div className="p-6 relative overflow-hidden">
          <span
            className={cn(
              "absolute top-2 left-4 text-6xl font-serif text-muted-foreground/20 transition-all duration-500",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4",
            )}
            style={{ transitionDelay: `${index * 150 + 300}ms` }}
          >
            "
          </span>
          <p
            className={cn(
              "text-lg italic leading-relaxed relative z-10 transition-colors duration-300",
              isHovered && "text-foreground",
            )}
          >
            "{quote}"
          </p>
        </div>
      </div>
    </div>
  )
}
