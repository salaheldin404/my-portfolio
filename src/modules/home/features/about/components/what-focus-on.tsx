"use client"

import { Target } from "lucide-react"
import type { AboutPrinciple } from "../types"
import { SectionHeader } from "@/modules/home/components/section-header"
import { ScrollReveal } from "@/modules/home/components/scroll-reveal"
import { getRowStaggerDelay, useResponsiveColumns } from "@/modules/home/hooks/use-responsive-columns"
import { PrincipleCard } from "./principle-card"

type WhatIFocusOnProps = {
  items: AboutPrinciple[]
  shouldReduceMotion: boolean
}

export const WhatIFocusOn = ({
  items,
  shouldReduceMotion,
}: WhatIFocusOnProps) => {
  const columns = useResponsiveColumns({ base: 1, md: 2 })

  return (
    <section className="space-y-5">
      <SectionHeader
        eyebrow="Focus"
        title="What I Focus On"
        description="The priorities I keep in mind while building personal projects and learning through hands-on work."
        icon={Target}
        compact
        shouldReduceMotion={shouldReduceMotion}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((principle, index) => (
          <ScrollReveal
            key={principle.title}
            distance={16}
            delay={getRowStaggerDelay(index, columns, 0.08)}
            shouldReduceMotion={shouldReduceMotion}
          >
            <PrincipleCard principle={principle} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}