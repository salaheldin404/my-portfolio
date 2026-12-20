"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export type ScrollRevealTag = "div" | "article" | "li" | "section"

export type ScrollRevealProps = {
  children: ReactNode
  as?: ScrollRevealTag
  className?: string
  distance?: number
  duration?: number
  delay?: number
  amount?: "some" | "all" | number
  once?: boolean
  shouldReduceMotion?: boolean
}

export const ScrollReveal = ({
  children,
  as = "div",
  className,
  distance = 20,
  duration = 0.6,
  delay = 0,
  amount = 0.2,
  once = true,
  shouldReduceMotion,
}: ScrollRevealProps) => {
  const prefersReducedMotion = useReducedMotion()
  const reduceMotion = shouldReduceMotion ?? prefersReducedMotion ?? false

  const motionProps = {
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration, ease: "easeOut" as const, delay },
    viewport: { once, amount },
    className,
  }

  switch (as) {
    case "article":
      return <motion.article {...motionProps}>{children}</motion.article>
    case "li":
      return <motion.li {...motionProps}>{children}</motion.li>
    case "section":
      return <motion.section {...motionProps}>{children}</motion.section>
    default:
      return <motion.div {...motionProps}>{children}</motion.div>
  }
}
