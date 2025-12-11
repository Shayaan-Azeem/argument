"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedLineChart } from "@/components/animated-line-chart"
import { AnimatedStat } from "@/components/animated-stat"
import { AnimatedText } from "@/components/animated-text"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export function EntryLevelSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 })

  const declineData = {
    series1: [
      { label: "Early 2024", value: 68000 },
      { label: "Mid 2024", value: 50000 },
      { label: "Late 2024", value: 38000 },
      { label: "2025", value: 30000 },
    ],
  }

  const stabilityData = {
    series1: [
      { label: "Early 2024", value: 55000 },
      { label: "Mid 2024", value: 57000 },
      { label: "Late 2024", value: 58000 },
      { label: "2025", value: 60000 },
    ],
  }

  return (
    <ScrollSection id="entry-level" animation="slide-up" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 5
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          WHERE THE ENTRY LEVEL{" "}
          <AnimatedText effect="highlight" delay={300}>
            WENT
          </AnimatedText>
        </h2>

        <p className="text-xl font-bold mb-8">
          <AnimatedText effect="underline" delay={500}>
            National hiring trends show a sharp collapse in permanent junior roles.
          </AnimatedText>
        </p>

        <h3 className="font-bold text-xl mb-4 font-mono">Metrics:</h3>
        <div className="grid md:grid-cols-3 gap-6 mb-4">
          <AnimatedStat value={68} suffix="K → 30K" label="Entry level jobs" />
          <AnimatedStat value={55} suffix="K–60K" label="Subsidized placements (stable)" highlight />
          <AnimatedStat value={13} suffix="%" label="Graduate unemployment" />
        </div>
        <p className="text-xs font-mono text-muted-foreground mb-12">
          <span className="text-primary">Source: Statistics Canada Labour Force Survey, 2024-2025</span>
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div>
            <AnimatedLineChart
              title="decline of permanent entry level jobs"
              data={declineData}
              series1Label="Permanent Entry Level"
              series1Color="var(--chart-1)"
              maxValue={80000}
            />
            <p className="text-xs font-mono text-muted-foreground mt-2">
              <span className="text-primary">(Statistics Canada, 2024-2025)</span>
            </p>
          </div>
          <div>
            <AnimatedLineChart
              title="stability of subsidized placements"
              data={stabilityData}
              series1Label="Subsidized Placements"
              series1Color="var(--chart-2)"
              maxValue={80000}
            />
            <p className="text-xs font-mono text-muted-foreground mt-2">
              <span className="text-primary">(ESDC Program Data, 2024-2025)</span>
            </p>
          </div>
        </div>

        <p className="text-lg mb-6">
          Temporary roles remain steady because they are cheap. permanent roles vanish because they are not subsidized.
        </p>

        <div
          ref={ref}
          className={cn(
            "p-6 bg-secondary border-3 border-foreground relative overflow-hidden transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          <div
            className={cn(
              "absolute top-0 left-0 w-full h-1 bg-[var(--chart-1)] transition-all duration-700",
              isVisible ? "scale-x-100" : "scale-x-0",
            )}
            style={{ transformOrigin: "left" }}
          />
          <p className="text-xl font-bold text-center">
            If automation or economic downturn were responsible, both categories would decline.{" "}
            <AnimatedText effect="underline" delay={700}>
              they do not.
            </AnimatedText>
          </p>
          <p className="text-center mt-4 text-muted-foreground">
            The stability of subsidized placements alongside the collapse in permanent jobs strongly suggests
            substitution rather than external economic forces.
          </p>
          <div
            className={cn(
              "absolute bottom-0 right-0 w-full h-1 bg-[var(--chart-2)] transition-all duration-700 delay-300",
              isVisible ? "scale-x-100" : "scale-x-0",
            )}
            style={{ transformOrigin: "right" }}
          />
        </div>
      </div>
    </ScrollSection>
  )
}
