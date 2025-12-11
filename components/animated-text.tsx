"use client"

import type React from "react"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface AnimatedTextProps {
  children: React.ReactNode
  effect: "underline" | "highlight" | "strikethrough" | "reveal" | "border-draw"
  className?: string
  delay?: number
}

export function AnimatedText({ children, effect, className, delay = 0 }: AnimatedTextProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 })
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setShouldAnimate(true), delay)
      return () => clearTimeout(timer)
    }
  }, [isVisible, delay])

  const effectClass = {
    underline: "underline-thesis",
    highlight: "highlight-effect",
    strikethrough: "strikethrough-animate",
    reveal: "reveal-up",
    "border-draw": "border-draw",
  }[effect]

  return (
    <span ref={ref} className={cn(effectClass, shouldAnimate && "animate", className)}>
      {children}
    </span>
  )
}
