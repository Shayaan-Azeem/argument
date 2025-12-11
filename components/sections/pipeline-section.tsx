"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedBarChart } from "@/components/animated-bar-chart"
import { AnimatedText } from "@/components/animated-text"
import { StaggeredList } from "@/components/staggered-list"

export function PipelineSection() {
  const unemploymentData = [
    { label: "Bachelor's Degree (20-24)", value: 14, color: "var(--chart-1)" },
    { label: "High School (20-24)", value: 11, color: "var(--chart-2)" },
  ]

  return (
    <ScrollSection id="pipeline" animation="slide-up" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 1
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          THE PIPELINE IS{" "}
          <AnimatedText effect="highlight" delay={300}>
            BROKEN
          </AnimatedText>
        </h2>

        <StaggeredList className="space-y-6 text-lg leading-relaxed mb-12">
          <p>
            Students do everything the system asks of them. They complete demanding programs, take multiple internships,
            and gain real technical experience. Universities promise that co-op placements will open doors to stable
            employment.
          </p>

          <p>
            Yet upon graduation, new graduates enter one of the most constrained junior labour markets on record{" "}
            <span className="text-xs font-mono text-primary">(Indeed Hiring Lab)</span>. This shortage is not a
            reflection of student ability. It is evidence of a hiring system that no longer reserves space for full-time
            junior roles.
          </p>
        </StaggeredList>

        <AnimatedBarChart
          title="Unemployment Rate: New Graduates vs. High School Graduates"
          data={unemploymentData}
          showPercentage
          horizontal
        />

        <p className="text-sm text-muted-foreground mt-4 font-mono">
          Bachelor graduates (20–24): <strong>14 percent</strong> | High school graduates (20–24):{" "}
          <strong>11 percent</strong>
        </p>

        <p className="text-lg mt-8">
          Even with higher education and relevant experience, new graduates face significantly higher unemployment.{" "}
          <AnimatedText effect="underline" delay={500}>
            This contradicts the common assumption that more experience or more education alone solves the entry-level
            problem.
          </AnimatedText>
        </p>
      </div>
    </ScrollSection>
  )
}
