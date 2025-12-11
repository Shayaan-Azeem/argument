"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedBarChart } from "@/components/animated-bar-chart"
import { AnimatedText } from "@/components/animated-text"
import { StaggeredList } from "@/components/staggered-list"

export function ConversionSection() {
  const conversionData = [
    { label: "Converted to FT", value: 39, color: "var(--chart-3)" },
    { label: "No Offer", value: 64, color: "var(--chart-1)" },
    { label: "No Intent to Hire", value: 20, color: "var(--chart-4)" },
  ]

  const findings = [
    {
      stat: "36 percent",
      text: "of students receive job offers in their field",
      source: "(CEWIL Canada, 2023)",
    },
    {
      stat: "20 percent",
      text: "of employers have no intention of hiring long term",
      source: "(CEWIL Canada Employer Survey, 2023)",
    },
    {
      stat: "30 to 48 percent",
      text: "transition to full time roles",
      source: "(NACE, 2023)",
      prefix: "only",
    },
    {
      stat: "66 percent",
      text: "do not remain with their student employer",
      source: "(University of Waterloo Co-op Statistics, 2024)",
    },
  ]

  return (
    <ScrollSection animation="slide-up" className="py-24 px-4 bg-muted">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 4
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          THE CONVERSION{" "}
          <AnimatedText effect="highlight" delay={300}>
            MYTH
          </AnimatedText>
        </h2>

        <p className="text-lg mb-8">
          Subsidy programs often promise students that internships are "pathways to employment."{" "}
          <AnimatedText effect="underline" delay={500}>
            however, national evidence shows that few of these temporary roles convert into permanent work.
          </AnimatedText>
        </p>

        <div className="bg-card border-3 border-foreground p-8 mb-12 shadow-md">
          <h3 className="font-bold text-xl mb-6 font-mono">Key Findings:</h3>
          <StaggeredList className="space-y-4 text-lg">
            {findings.map((finding, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary mt-2 shrink-0" />
                <span>
                  {finding.prefix && `${finding.prefix} `}
                  <strong className="text-[var(--chart-1)]">{finding.stat}</strong> {finding.text}{" "}
                  <span className="text-xs font-mono text-primary">{finding.source}</span>
                </span>
              </li>
            ))}
          </StaggeredList>
        </div>

        <p className="text-lg mb-8">
          Co op experience provides meaningful learning, but without structural support for conversion,{" "}
          <AnimatedText effect="underline" delay={600}>
            most students reach graduation without a viable entry point into their field.
          </AnimatedText>
        </p>

        <AnimatedBarChart title="student to full time conversion" data={conversionData} showPercentage />
        <p className="text-xs font-mono text-muted-foreground mt-3">
          <span className="text-primary">
            Sources: CEWIL Canada 2023; NACE 2023; University of Waterloo Co-op Statistics 2024
          </span>
        </p>
      </div>
    </ScrollSection>
  )
}
