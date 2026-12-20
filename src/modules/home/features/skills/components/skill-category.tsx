"use client"

import type { SkillCategory as SkillCategoryType } from "../types"
import { SkillCard } from "./skill-card"
import { ScrollReveal } from "@/modules/home/components/scroll-reveal"
import { getRowStaggerDelay, useResponsiveColumns } from "@/modules/home/hooks/use-responsive-columns"

type SkillCategoryProps = {
  category: SkillCategoryType
  delay?: number
  shouldReduceMotion?: boolean
}

export const SkillCategory = ({
  category,
  delay = 0,
  shouldReduceMotion = false,
}: SkillCategoryProps) => {
  const skillColumns = useResponsiveColumns({ base: 1, sm: 2 })

  return (
    <ScrollReveal
      distance={20}
      delay={delay}
      amount="some"
      shouldReduceMotion={shouldReduceMotion}
      className="rounded-2xl border border-border/80 bg-card/55 p-5 sm:p-6 backdrop-blur-sm shadow-lg shadow-black/5 dark:shadow-black/20"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
        {category.title}
      </h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {category.skills.map((skill, skillIndex) => (
          <ScrollReveal
            key={skill.id}
            as="li"
            distance={16}
            delay={getRowStaggerDelay(skillIndex, skillColumns, 0.08)}
            shouldReduceMotion={shouldReduceMotion}
          >
            <SkillCard skill={skill} />
          </ScrollReveal>
        ))}
      </ul>
    </ScrollReveal>
  )
}
