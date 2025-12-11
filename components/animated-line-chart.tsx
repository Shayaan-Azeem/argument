"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

interface DataPoint {
  label: string
  value: number
}

interface AnimatedLineChartProps {
  title: string
  data: {
    series1: DataPoint[]
    series2?: DataPoint[]
  }
  series1Label: string
  series2Label?: string
  series1Color?: string
  series2Color?: string
  maxValue?: number
  className?: string
}

export function AnimatedLineChart({
  title,
  data,
  series1Label,
  series2Label,
  series1Color = "var(--chart-1)",
  series2Color = "var(--chart-2)",
  maxValue,
  className,
}: AnimatedLineChartProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })
  const [hoveredPoint, setHoveredPoint] = useState<{ series: number; index: number } | null>(null)
  const [animationProgress, setAnimationProgress] = useState(0)

  useEffect(() => {
    if (isVisible) {
      const duration = 2000
      const startTime = Date.now()
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        setAnimationProgress(progress)
        if (progress < 1) requestAnimationFrame(animate)
      }
      requestAnimationFrame(animate)
    }
  }, [isVisible])

  const allValues = [...data.series1.map((d) => d.value), ...(data.series2?.map((d) => d.value) || [])]
  const max = maxValue || Math.max(...allValues) * 1.1
  const chartHeight = 200
  const chartWidth = 100

  const getPath = (points: DataPoint[], progress = 1) => {
    if (points.length === 0) return ""
    const step = chartWidth / (points.length - 1)
    const visiblePoints = Math.ceil(points.length * progress)
    return points
      .slice(0, visiblePoints)
      .map((point, i) => {
        const x = i * step
        const y = chartHeight - (point.value / max) * chartHeight
        return `${i === 0 ? "M" : "L"} ${x} ${y}`
      })
      .join(" ")
  }

  const getPointCoords = (points: DataPoint[]) => {
    const step = chartWidth / (points.length - 1)
    return points.map((point, i) => ({
      x: i * step,
      y: chartHeight - (point.value / max) * chartHeight,
      value: point.value,
      label: point.label,
    }))
  }

  const series1Points = getPointCoords(data.series1)
  const series2Points = data.series2 ? getPointCoords(data.series2) : []

  return (
    <div ref={ref} className={cn("border-3 border-foreground bg-card p-6 shadow-md", className)}>
      <h4 className="font-mono text-sm font-bold uppercase tracking-wider mb-6">{title}</h4>

      <div className="relative">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-48" preserveAspectRatio="none">
          {/* Grid lines with fade-in animation */}
          {[0, 25, 50, 75, 100].map((percent, i) => (
            <line
              key={percent}
              x1="0"
              y1={chartHeight - (percent / 100) * chartHeight}
              x2={chartWidth}
              y2={chartHeight - (percent / 100) * chartHeight}
              stroke="currentColor"
              strokeOpacity={isVisible ? 0.1 : 0}
              strokeWidth="0.5"
              style={{ transition: `stroke-opacity 0.5s ease ${i * 0.1}s` }}
            />
          ))}

          {isVisible && (
            <path
              d={`${getPath(data.series1, animationProgress)} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`}
              fill={series1Color}
              fillOpacity={0.1}
              className="transition-opacity duration-500"
            />
          )}

          {/* Series 1 - animated line */}
          <path
            d={getPath(data.series1, animationProgress)}
            fill="none"
            stroke={series1Color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("transition-all duration-300", isVisible ? "opacity-100" : "opacity-0")}
          />

          {isVisible &&
            series1Points.map((point, i) => (
              <g key={`s1-${i}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={hoveredPoint?.series === 1 && hoveredPoint?.index === i ? 6 : 4}
                  fill={series1Color}
                  stroke="white"
                  strokeWidth="2"
                  className="transition-all duration-200 cursor-pointer"
                  style={{
                    opacity: animationProgress > i / data.series1.length ? 1 : 0,
                    transform: `scale(${animationProgress > i / data.series1.length ? 1 : 0})`,
                    transformOrigin: `${point.x}px ${point.y}px`,
                  }}
                  onMouseEnter={() => setHoveredPoint({ series: 1, index: i })}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                {/* Tooltip on hover */}
                {hoveredPoint?.series === 1 && hoveredPoint?.index === i && (
                  <g>
                    <rect
                      x={point.x - 25}
                      y={point.y - 35}
                      width="50"
                      height="25"
                      fill="black"
                      stroke="black"
                      strokeWidth="2"
                    />
                    <text
                      x={point.x}
                      y={point.y - 18}
                      textAnchor="middle"
                      fill="white"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {point.value.toLocaleString()}
                    </text>
                  </g>
                )}
              </g>
            ))}

          {/* Series 2 */}
          {data.series2 && (
            <>
              <path
                d={getPath(data.series2, animationProgress)}
                fill="none"
                stroke={series2Color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="8 4"
                className={cn("transition-all duration-300", isVisible ? "opacity-100" : "opacity-0")}
              />
              {isVisible &&
                series2Points.map((point, i) => (
                  <g key={`s2-${i}`}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={hoveredPoint?.series === 2 && hoveredPoint?.index === i ? 6 : 4}
                      fill={series2Color}
                      stroke="white"
                      strokeWidth="2"
                      className="transition-all duration-200 cursor-pointer"
                      style={{
                        opacity: animationProgress > i / (data.series2?.length || 1) ? 1 : 0,
                        transform: `scale(${animationProgress > i / (data.series2?.length || 1) ? 1 : 0})`,
                        transformOrigin: `${point.x}px ${point.y}px`,
                      }}
                      onMouseEnter={() => setHoveredPoint({ series: 2, index: i })}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    {hoveredPoint?.series === 2 && hoveredPoint?.index === i && (
                      <g>
                        <rect
                          x={point.x - 25}
                          y={point.y - 35}
                          width="50"
                          height="25"
                          fill="black"
                          stroke="black"
                          strokeWidth="2"
                        />
                        <text
                          x={point.x}
                          y={point.y - 18}
                          textAnchor="middle"
                          fill="white"
                          fontSize="8"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {point.value.toLocaleString()}
                        </text>
                      </g>
                    )}
                  </g>
                ))}
            </>
          )}
        </svg>

        {/* X-axis labels */}
        <div className="flex justify-between mt-2 text-xs font-mono text-muted-foreground">
          {data.series1.map((point, i) => (
            <span
              key={i}
              className="transition-opacity duration-500"
              style={{ opacity: isVisible ? 1 : 0, transitionDelay: `${i * 0.1}s` }}
            >
              {point.label}
            </span>
          ))}
        </div>
      </div>

      {/* Legend with animation */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <div
          className="flex items-center gap-2 transition-all duration-500"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateX(0)" : "translateX(-10px)" }}
        >
          <div className="w-4 h-1" style={{ backgroundColor: series1Color }} />
          <span className="font-medium">{series1Label}</span>
        </div>
        {series2Label && (
          <div
            className="flex items-center gap-2 transition-all duration-500 delay-100"
            style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateX(0)" : "translateX(-10px)" }}
          >
            <div className="w-4 h-1 border-t-2 border-dashed" style={{ borderColor: series2Color }} />
            <span className="font-medium">{series2Label}</span>
          </div>
        )}
      </div>
    </div>
  )
}
