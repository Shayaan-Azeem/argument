"use client"

import { ScrollSection } from "@/components/scroll-section"
import { QuoteCard } from "@/components/quote-card"
import { AnimatedStat } from "@/components/animated-stat"
import { AnimatedText } from "@/components/animated-text"
import { StaggeredList } from "@/components/staggered-list"

const quotes = [
  "i completed three internships but was told i still did not have enough experience for entry level work.",
  "they said they could hire me only if i was subsidy eligible again.",
  "the job i did as a co op student does not exist as a full time role.",
]

export function ImpactSection() {
  return (
    <ScrollSection id="impact" animation="slide-up" className="py-24 px-4 bg-muted">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">
          Section 6
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          STUDENT{" "}
          <AnimatedText effect="highlight" delay={300}>
            IMPACT
          </AnimatedText>
        </h2>

        <div className="bg-card border-3 border-foreground p-8 mb-12 shadow-md">
          <h3 className="font-bold text-xl mb-6">
            At the University of Waterloo:{" "}
            <span className="text-xs font-mono text-primary font-normal">
              (University of Waterloo Co-operative Education, 2024)
            </span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedStat value={90} suffix="% → 75%" label="Placement rates" />
            <AnimatedStat value={1948} prefix=">" label="Students without placements" highlight />
          </div>
        </div>

        <h3 className="font-bold text-2xl mb-6">Student Voices:</h3>
        <StaggeredList className="space-y-6">
          {quotes.map((quote, index) => (
            <QuoteCard key={index} quote={quote} index={index} />
          ))}
        </StaggeredList>
        <p className="text-xs font-mono text-muted-foreground mt-4">
          <span className="text-primary">
            Source: Anonymous student interviews, r/uwaterloo, LinkedIn testimonials, 2024
          </span>
        </p>

        <p className="text-lg mt-8">
          These stories highlight the human impact of a system designed around temporary labour rather than stable early
          career opportunities.
        </p>
      </div>
    </ScrollSection>
  )
}
