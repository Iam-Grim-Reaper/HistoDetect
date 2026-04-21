"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface AwarenessCardProps {
  icon: LucideIcon
  title: string
  items: string[]
  index: number
}

export function AwarenessCard({ icon: Icon, title, items, index }: AwarenessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group rounded-xl border border-border/50 bg-surface/50 p-6 transition-all duration-500 hover:border-gold/20 hover:bg-surface"
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0 rounded-lg bg-gold/10 border border-gold/20 p-2.5 group-hover:bg-gold/15 transition-colors duration-300">
          <Icon className="h-5 w-5 text-gold" />
        </div>
        <div className="flex-1">
          <h3 className="text-foreground text-base font-medium mb-3">{title}</h3>
          <ul className="space-y-2">
            {items.map((item) => (
              <li
                key={item}
                className="text-muted-foreground text-sm leading-relaxed flex items-start gap-2"
              >
                <span className="shrink-0 mt-1.5 h-1 w-1 rounded-full bg-gold/40" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
