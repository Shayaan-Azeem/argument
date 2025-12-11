"use client"

import { cn } from "@/lib/utils"

interface MarqueeBannerProps {
  text: string
  className?: string
  speed?: "slow" | "normal" | "fast"
}

export function MarqueeBanner({ text, className, speed = "normal" }: MarqueeBannerProps) {
  const speedClass = {
    slow: "animate-[marquee_30s_linear_infinite]",
    normal: "animate-[marquee_20s_linear_infinite]",
    fast: "animate-[marquee_10s_linear_infinite]",
  }[speed]

  const repeatedText = `${text} • `.repeat(10)

  return (
    <div
      className={cn(
        "overflow-hidden whitespace-nowrap bg-foreground text-background py-3 border-y-3 border-foreground",
        className,
      )}
    >
      <div className={cn("inline-block", speedClass)}>
        <span className="font-mono text-sm font-bold uppercase tracking-widest">{repeatedText}</span>
        <span className="font-mono text-sm font-bold uppercase tracking-widest">{repeatedText}</span>
      </div>
    </div>
  )
}
