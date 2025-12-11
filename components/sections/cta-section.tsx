"use client"

import { ScrollSection } from "@/components/scroll-section"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { AnimatedText } from "@/components/animated-text"
import { cn } from "@/lib/utils"
import { useState } from "react"

const ctas = [
  {
    audience: "For students",
    action: "choose employers who demonstrate long term commitment.",
    color: "var(--chart-1)",
  },
  {
    audience: "For voters",
    action: "ask representatives to review subsidy effectiveness.",
    color: "var(--chart-3)",
  },
  {
    audience: "For policy makers",
    action: "align incentives with real job creation.",
    color: "var(--chart-2)",
  },
]

export function CTASection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <ScrollSection animation="slide-up" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 9
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          CALLS TO{" "}
          <AnimatedText effect="highlight" delay={300}>
            ACTION
          </AnimatedText>
        </h2>

        <div ref={ref} className="grid md:grid-cols-3 gap-6 mb-12">
          {ctas.map((cta, index) => (
            <div
              key={index}
              className={cn(
                "border-3 border-foreground p-6 text-left transition-all duration-500 cursor-pointer relative overflow-hidden",
                index === 1 ? "bg-secondary" : "bg-card",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                hoveredIndex === index && "shadow-lg -translate-y-1",
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Animated number badge */}
              <div
                className={cn(
                  "absolute -top-3 -left-3 w-10 h-10 border-3 border-foreground flex items-center justify-center font-mono font-bold text-lg transition-all duration-300",
                  hoveredIndex === index ? "scale-110" : "scale-100",
                )}
                style={{ backgroundColor: cta.color }}
              >
                {index + 1}
              </div>
              <h3 className="font-bold text-lg mb-3 mt-4">{cta.audience}:</h3>
              <p className="text-muted-foreground">{cta.action}</p>
              {/* Bottom line animation on hover */}
              <div
                className={cn(
                  "absolute bottom-0 left-0 h-1 transition-all duration-300",
                  hoveredIndex === index ? "w-full" : "w-0",
                )}
                style={{ backgroundColor: cta.color }}
              />
            </div>
          ))}
        </div>

        <Button
          size="lg"
          className="border-3 border-foreground shadow-md hover:shadow-lg hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold group"
          asChild
        >
          <a href="#pipeline">
            read the full investigation
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Button>
      </div>
    </ScrollSection>
  )
}
