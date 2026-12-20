"use client"

import { useSyncExternalStore } from "react"

export type Breakpoint = "base" | "sm" | "md" | "lg" | "xl"

export type ResponsiveColumnsConfig = {
  base?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
}

const MEDIA_QUERIES: ReadonlyArray<{ bp: Exclude<Breakpoint, "base">; query: string }> = [
  { bp: "xl", query: "(min-width: 1280px)" },
  { bp: "lg", query: "(min-width: 1024px)" },
  { bp: "md", query: "(min-width: 768px)" },
  { bp: "sm", query: "(min-width: 640px)" },
]

function subscribeBreakpoint(callback: () => void) {
  const mqls = MEDIA_QUERIES.map(({ query }) => window.matchMedia(query))
  mqls.forEach((mql) => mql.addEventListener("change", callback))
  return () => {
    mqls.forEach((mql) => mql.removeEventListener("change", callback))
  }
}

function getBreakpointSnapshot(): Breakpoint {
  for (const { bp, query } of MEDIA_QUERIES) {
    if (window.matchMedia(query).matches) return bp
  }
  return "base"
}

function getServerBreakpointSnapshot(): Breakpoint {
  return "base"
}

export function useBreakpoint(): Breakpoint {
  return useSyncExternalStore(
    subscribeBreakpoint,
    getBreakpointSnapshot,
    getServerBreakpointSnapshot
  )
}

export function useResponsiveColumns(config: ResponsiveColumnsConfig): number {
  const bp = useBreakpoint()
  const base = config.base ?? 1
  const sm = config.sm ?? base
  const md = config.md ?? sm
  const lg = config.lg ?? md
  const xl = config.xl ?? lg

  switch (bp) {
    case "xl":
      return xl
    case "lg":
      return lg
    case "md":
      return md
    case "sm":
      return sm
    default:
      return base
  }
}

export function getRowStaggerDelay(index: number, columns: number, step = 0.1): number {
  return columns > 1 ? (index % columns) * step : 0
}
