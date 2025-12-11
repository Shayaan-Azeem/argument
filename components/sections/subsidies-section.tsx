"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedBarChart } from "@/components/animated-bar-chart"
import { AnimatedStat } from "@/components/animated-stat"
import { AnimatedText } from "@/components/animated-text"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export function SubsidiesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })

  const subsidyData = [
    { label: "Would hire without subsidy", value: 24, color: "var(--chart-3)" },
    { label: "Rely on subsidy", value: 76, color: "var(--chart-1)" },
  ]

  const cycleSteps = ["student in", "student out", "student in", "student out"]

  return (
    <ScrollSection id="subsidies" animation="slide-up" className="py-24 px-4 bg-muted">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-foreground mb-4">
          Section 2
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          HOW SUBSIDIES{" "}
          <AnimatedText effect="highlight" delay={300}>
            CHANGE INCENTIVES
          </AnimatedText>
        </h2>

        <div className="space-y-6 text-lg leading-relaxed mb-12">
          <p>
            Co op wage subsidies lower labour costs considerably. although designed to help students gain experience,
            the program creates a powerful incentive for employers to hire rotating temporary workers rather than full
            time junior employees{" "}
            <span className="text-xs font-mono text-foreground font-bold">
              (ESDC Canada Summer Jobs Evaluation, 2022)
            </span>
            .
          </p>
        </div>

        <h3 className="font-bold text-xl mb-4 font-mono">Key Statistic:</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <AnimatedStat value={24} suffix="%" label="of employers would hire without subsidies" highlight />
          <AnimatedStat value={76} suffix="%" label="rely on subsidy funding to create the role" />
        </div>
        <p className="text-xs font-mono text-muted-foreground mb-8 -mt-6">
          <span className="text-foreground font-bold">Source: CEWIL Canada Employer Survey, 2023</span>
        </p>

        <p className="text-lg mb-8">
          <AnimatedText effect="underline" delay={400}>
            These numbers show systemic dependence.
          </AnimatedText>{" "}
          many roles exist only because they are subsidized, not because they reflect genuine long term hiring needs.
        </p>

        <div className="bg-card border-3 border-foreground p-8 mb-12 shadow-md">
          <p className="text-lg mb-6">
            Employers can receive subsidies every term. this turns many roles into repeating four month cycles:
          </p>
          <div ref={ref} className="flex flex-wrap items-center gap-3 font-mono text-lg font-bold">
            {cycleSteps.map((step, index) => (
              <div key={index} className="flex items-center gap-3">
                <span
                  className={cn(
                    "px-4 py-2 border-3 border-foreground transition-all duration-500",
                    index % 2 === 0 ? "bg-[var(--chart-3)]" : "bg-card",
                    isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-4 opacity-0 scale-95",
                  )}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  {step}
                </span>
                {index < cycleSteps.length - 1 && (
                  <span
                    className={cn(
                      "text-muted-foreground transition-all duration-300",
                      isVisible ? "opacity-100" : "opacity-0",
                    )}
                    style={{ transitionDelay: `${index * 200 + 100}ms` }}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 text-xl font-bold">
            <AnimatedText effect="underline" delay={1000}>
              the job remains, but the opportunity for a permanent employee does not.
            </AnimatedText>
          </p>
        </div>

        <AnimatedBarChart title="which employers would hire without subsidy" data={subsidyData} showPercentage />
        <p className="text-xs font-mono text-muted-foreground mt-3">
          <span className="text-foreground font-bold">Source: CEWIL Canada Employer Survey, 2023</span>
        </p>
      </div>
    </ScrollSection>
  )
}
