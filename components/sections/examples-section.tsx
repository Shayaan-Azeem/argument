"use client"

import { ScrollSection } from "@/components/scroll-section"
import { AnimatedBarChart } from "@/components/animated-bar-chart"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import Image from "next/image"

const companies = [
  {
    name: "Shopify",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopify_logo_2018.svg/1200px-Shopify_logo_2018.svg.png",
    description: "Hiring approximately 1,000 engineering interns for 2025.",
    source: "TechTalent.ca, 2024",
  },
  {
    name: "Nokia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Nokia_2023.svg/2560px-Nokia_2023.svg.png",
    description: "Recurring four month co ops in software, hardware, and testing.",
    source: "Nokia Careers Portal, 2024",
  },
  {
    name: "Groq",
    logo: "https://miro.medium.com/v2/resize:fit:1400/1*b9wiAr_HG6ct7uYtCnf0xA.png",
    description: "Interns contribute directly to production level engineering work.",
    source: "Groq Careers Portal, 2024",
  },
  {
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png",
    description: "Multiple internship cycles per year. many roles return each term without converting.",
    source: "IBM Careers Portal, 2024",
  },
]

function CompanyCard({ name, logo, description, source, index }: (typeof companies)[0] & { index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })

  return (
    <div
      ref={ref}
      className={cn(
        "border-3 border-foreground bg-card p-6 shadow-md transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="h-10 mb-4 flex items-center">
        <Image
          src={logo || "/placeholder.svg"}
          alt={`${name} logo`}
          width={120}
          height={40}
          className="h-8 w-auto object-contain"
          unoptimized
        />
      </div>
      <p className="text-muted-foreground mb-3">{description}</p>
      <p className="font-mono text-xs text-foreground font-bold">({source})</p>
    </div>
  )
}

export function ExamplesSection() {
  const shopifyData = [
    { label: "Shopify Interns", value: 988, color: "var(--chart-2)" },
    { label: "Tech Junior Postings", value: 444, color: "var(--chart-1)" },
  ]

  return (
    <ScrollSection id="examples" animation="slide-up" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-foreground mb-4">
          Section 3
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          REAL WORLD <span className="highlight-effect">EXAMPLES</span>
        </h2>

        <p className="text-lg mb-8">This pattern appears across major technology employers.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {companies.map((company, index) => (
            <CompanyCard key={company.name} {...company} index={index} />
          ))}
        </div>

        <div className="mb-8 p-6 bg-[var(--chart-3)] border-3 border-foreground">
          <p className="text-lg">
            These companies are not acting irresponsibly.{" "}
            <span className="underline-thesis">
              they are responding rationally to a system that rewards temporary subsidized hiring over permanent junior
              employment.
            </span>
          </p>
        </div>

        <AnimatedBarChart title="Shopify intern intake vs junior tech postings" data={shopifyData} />

        <p className="text-sm text-muted-foreground mt-4 font-mono">
          Shopify interns: <strong>988</strong> | Tech junior postings: <strong>444</strong>
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Shopify's intern volume now exceeds junior postings in the broader tech sector, reflecting the national shift
          toward temporary student labour{" "}
          <span className="text-xs text-foreground font-bold">(Indeed Hiring Lab Canada, 2024)</span>.
        </p>
      </div>
    </ScrollSection>
  )
}
