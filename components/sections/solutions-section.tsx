"use client"

import { ScrollSection } from "@/components/scroll-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

const policies = [
  "limit how many times subsidies can be used for the same job",
  "require transparent reporting on long term employment outcomes",
  "reserve subsidies for training roles, not operational labour",
  "link repeat funding to conversion performance",
  "ensure students understand subsidy eligibility",
]

export function SolutionsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <ScrollSection id="solutions" animation="slide-up" className="py-24 px-4 bg-muted">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-foreground mb-4">
          Section 8
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          HOW TO <span className="highlight-effect">FIX THIS</span>
        </h2>

        <div ref={ref} className="border-3 border-foreground bg-card p-8 shadow-md">
          <h3 className="font-bold text-2xl mb-2">Policy Recommendations:</h3>
          <p className="text-xs font-mono text-foreground font-bold mb-6">
            (Based on ESDC 2022; OECD Youth Employment Review 2023)
          </p>
          <ul className="space-y-4">
            {policies.map((policy, index) => (
              <li
                key={index}
                className={cn(
                  "flex items-start gap-4 text-lg transition-all duration-500",
                  isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span className="w-8 h-8 bg-[var(--chart-3)] border-3 border-foreground flex items-center justify-center font-mono font-bold shrink-0">
                  {index + 1}
                </span>
                <span className="pt-1">{policy}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-lg mt-8 text-center">
          These reforms would encourage employers to use subsidies as intended:{" "}
          <span className="underline-thesis">to build pathways into stable work.</span>
        </p>
      </div>
    </ScrollSection>
  )
}
