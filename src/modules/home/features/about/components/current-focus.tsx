"use client"

import { Radar } from "lucide-react"
import type { AboutFocusItem } from "../types"
import { SectionHeader } from "@/modules/home/components/section-header"
import { ScrollReveal } from "@/modules/home/components/scroll-reveal"
import { useBreakpoint } from "@/modules/home/hooks/use-responsive-columns"

type CurrentFocusProps = {
  items: AboutFocusItem[]
  shouldReduceMotion: boolean
}

export const CurrentFocus = ({ items, shouldReduceMotion }: CurrentFocusProps) => {
  const breakpoint = useBreakpoint()
  const isMobile = breakpoint === "base"

  return (
    <section className="space-y-5">
      <SectionHeader
        eyebrow="Exploration"
        title="Currently Exploring"
        description="The areas I am studying right now to keep improving my project work and engineering judgment."
        icon={Radar}
        compact
        shouldReduceMotion={shouldReduceMotion}
      />

      <ul className="flex flex-wrap gap-3">
        {items.map((item, index) => (
          <ScrollReveal
            key={item.label}
            as="li"
            distance={10}
            delay={isMobile ? 0 : index * 0.06}
            shouldReduceMotion={shouldReduceMotion}
          >
            <span className="inline-flex items-center rounded-full border border-border/70 bg-card/70 px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
              <span
                className="mr-2 size-1.5 rounded-full bg-primary/70"
                aria-hidden="true"
              />
              {item.label}
            </span>
          </ScrollReveal>
        ))}
      </ul>
    </section>
  )
}