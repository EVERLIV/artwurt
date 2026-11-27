"use client"

import { motion, type HTMLMotionProps } from "motion/react"
import { cn } from "@/lib/utils"

type FadeInProps = HTMLMotionProps<"div"> & {
  delay?: number
  /** Animate on mount instead of scroll into view (use in hero) */
  immediate?: boolean
}

export function FadeIn({
  className,
  delay = 0,
  immediate = false,
  children,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      style={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
