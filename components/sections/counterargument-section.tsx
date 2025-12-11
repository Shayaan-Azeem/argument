"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedText } from "@/components/animated-text"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export function CounterargumentSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })

  return (
    <ScrollSection animation="slide-up" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 7
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          COUNTERARGUMENT{" "}
          <AnimatedText effect="highlight" delay={300}>
            & RESPONSE
          </AnimatedText>
        </h2>

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {/* Counterargument */}
          <div
            className={cn(
              "border-3 border-foreground bg-card p-8 shadow-md transition-all duration-700",
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0",
            )}
          >
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider mb-4 text-muted-foreground">
              Counterargument
            </h3>
            <p className="text-lg leading-relaxed">
              Subsidies give students valuable experience. companies cannot hire without financial support. automation
              and economic pressure explain declining junior roles.
            </p>
          </div>

          {/* Response */}
          <div
            className={cn(
              "border-3 border-foreground bg-secondary p-8 shadow-md transition-all duration-700 delay-200",
              isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
            )}
          >
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider mb-4">Response</h3>
            <div className="space-y-4 text-lg">
              <p>
                <AnimatedText effect="underline" delay={500}>
                  Experience alone does not create a career pathway.
                </AnimatedText>
              </p>
              <p>
                if a job disappears when subsidies disappear,{" "}
                <strong>it was never a genuine entry level position.</strong>
              </p>
              <p>
                Economic explanations do not align with the data. subsidized placements remain unchanged while permanent
                roles collapse, indicating substitution, not technological displacement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScrollSection>
  )
}
