"use client"

import type { SkillCategory as SkillCategoryType } from "../types"
import { SkillCategory } from "./skill-category"
import { getRowStaggerDelay, useResponsiveColumns } from "@/modules/home/hooks/use-responsive-columns"

type SkillsGridProps = {
  categories: SkillCategoryType[]
  shouldReduceMotion?: boolean
}

export const SkillsGrid = ({ categories, shouldReduceMotion = false }: SkillsGridProps) => {
  const columns = useResponsiveColumns({ base: 1, md: 2 })

  return (
    <div className="relative z-10 grid gap-5 md:grid-cols-2">
      {categories.map((category, index) => (
        <SkillCategory
          key={category.id}
          category={category}
          delay={getRowStaggerDelay(index, columns, 0.1)}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </div>
  )
}
