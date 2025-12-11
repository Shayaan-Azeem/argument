"use client"

import { Button } from "@/components/ui/button"
import { AnimatedLineChart } from "@/components/animated-line-chart"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"
import { useEffect, useState } from "react"

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const [titleVisible, setTitleVisible] = useState(false)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setTitleVisible(true), 200)
      return () => clearTimeout(timer)
    }
  }, [isVisible])

  const heroChartData = {
    series1: [
      { label: "2024 Q1", value: 70000 },
      { label: "2024 Q2", value: 55000 },
      { label: "2024 Q3", value: 40000 },
      { label: "2025", value: 30000 },
    ],
    series2: [
      { label: "2024 Q1", value: 57000 },
      { label: "2024 Q2", value: 58000 },
      { label: "2024 Q3", value: 59000 },
      { label: "2025", value: 60000 },
    ],
  }

  return (
    <section className="min-h-screen flex flex-col justify-center pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto w-full">
        {/* Title */}
        <div
          ref={ref}
          className={cn(
            "mb-8 transition-all duration-1000",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
          )}
        >
          <span className="inline-block font-mono text-sm font-bold uppercase tracking-widest mb-4 px-3 py-1 border-3 border-foreground bg-foreground text-background">
            Investigation
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6">
            {"THE CO OP".split("").map((char, i) => (
              <span
                key={i}
                className={cn(
                  "inline-block transition-all duration-300",
                  titleVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
            <br />
            <span className="relative inline-block">
              <span
                className={cn(
                  "absolute inset-0 bg-[var(--chart-3)] -z-10 transition-all duration-700",
                  titleVisible ? "scale-x-100" : "scale-x-0",
                )}
                style={{ transformOrigin: "left", transitionDelay: "600ms" }}
              />
              {"TRAP".split("").map((char, i) => (
                <span
                  key={i}
                  className={cn(
                    "inline-block transition-all duration-300",
                    titleVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                  )}
                  style={{ transitionDelay: `${(i + 9) * 50}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>
          <p className="font-mono text-sm md:text-base text-muted-foreground max-w-xl">
            how subsidy programs remove the entry level and leave new grads stuck
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Text */}
          <div
            className={cn(
              "transition-all duration-1000 delay-300",
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
            )}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
              <AnimatedText effect="underline" delay={800}>
                new graduates are not the problem.
              </AnimatedText>
              <br />
              the system they enter is.
            </h2>

            <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
              Canada has one of the most educated young workforces in the world{" "}
              <span className="text-xs font-mono text-foreground font-bold">(OECD, 2023)</span>. yet large numbers of
              new graduates cannot secure stable entry level work. this is not because they lack ability. it is because
              many permanent junior roles have been replaced with temporary subsidized co op positions{" "}
              <span className="text-xs font-mono text-foreground font-bold">(Statistics Canada, 2024)</span>. students
              contribute meaningful labour throughout their degrees, but the same jobs rarely exist as full time
              positions once they graduate.
            </p>

            <p className="text-xl font-bold mb-8">
              <AnimatedText effect="highlight" delay={1200}>
                the work exists. the job does not.
              </AnimatedText>
            </p>

            <Button
              size="lg"
              className="border-3 border-foreground shadow-md hover:shadow-lg hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold bg-foreground text-background hover:bg-foreground/90 group"
              asChild
            >
              <a href="#pipeline">
                explore the evidence
                <ChevronDown className="ml-2 h-4 w-4 bounce-arrow" />
              </a>
            </Button>
          </div>

          {/* Right: Chart */}
          <div
            className={cn(
              "transition-all duration-1000 delay-500",
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
            )}
          >
            <AnimatedLineChart
              title="permanent entry level jobs vs subsidized placements"
              data={heroChartData}
              series1Label="Permanent Roles (collapsed)"
              series2Label="Subsidized Placements (stable)"
              series1Color="var(--chart-1)"
              series2Color="var(--chart-2)"
              maxValue={80000}
            />
            <p className="text-sm text-muted-foreground mt-3 font-mono">
              Permanent roles: <strong>70,000 → under 30,000</strong> | Subsidized placements:{" "}
              <strong>57,000 → 60,000 (stable)</strong>{" "}
              <span className="text-xs text-foreground font-bold">
                (Statistics Canada Labour Force Survey, 2024-2025)
              </span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              This widening gap illustrates a structural labour shift. permanent opportunities collapse while subsidized
              positions remain constant, showing that temporary labour is replacing, not supplementing, the entry level.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
