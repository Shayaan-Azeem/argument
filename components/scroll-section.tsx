"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface ScrollSectionProps {
  children: ReactNode
  className?: string
  id?: string
  animation?: "fade" | "slide-up" | "slide-left" | "slide-right" | "scale" | "blur"
}

export function ScrollSection({ children, className, id, animation = "fade" }: ScrollSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  const animationClasses = {
    fade: isVisible ? "opacity-100" : "opacity-0",
    "slide-up": isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0",
    "slide-left": isVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0",
    "slide-right": isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0",
    scale: isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0",
    blur: isVisible ? "blur-0 opacity-100" : "blur-sm opacity-0",
  }

  return (
    <section
      ref={ref}
      id={id}
      className={cn("transition-all duration-1000 ease-out", animationClasses[animation], className)}
    >
      {children}
    </section>
  )
}
