import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero-section"
import { PipelineSection } from "@/components/sections/pipeline-section"
import { SubsidiesSection } from "@/components/sections/subsidies-section"
import { ExamplesSection } from "@/components/sections/examples-section"
import { ConversionSection } from "@/components/sections/conversion-section"
import { EntryLevelSection } from "@/components/sections/entry-level-section"
import { ImpactSection } from "@/components/sections/impact-section"
import { CounterargumentSection } from "@/components/sections/counterargument-section"
import { SolutionsSection } from "@/components/sections/solutions-section"
import { CTASection } from "@/components/sections/cta-section"
import { FooterSection } from "@/components/sections/footer-section"
import { MarqueeBanner } from "@/components/marquee-banner"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MarqueeBanner text="THE WORK EXISTS • THE JOB DOES NOT" speed="normal" />
      <PipelineSection />
      <SubsidiesSection />
      <ExamplesSection />
      <ConversionSection />
      <EntryLevelSection />
      <ImpactSection />
      <CounterargumentSection />
      <SolutionsSection />
      <CTASection />
      <FooterSection />
    </main>
  )
}
