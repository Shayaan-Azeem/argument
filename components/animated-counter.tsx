"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useCounterAnimation } from "@/hooks/use-counter-animation"
import { cn } from "@/lib/utils"

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
  decimals?: number
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 2000,
  className,
  decimals = 0,
}: AnimatedCounterProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 })
  const count = useCounterAnimation(value, isVisible, duration, decimals)

  return (
    <span ref={ref} className={cn("counter-flip inline-block tabular-nums", className)}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}
