"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Microscope, Stethoscope, ArrowRight } from "lucide-react"
import { PageTransition } from "@/components/layout/page-transition"

const topics = [
  {
    title: "Colon Cancer",
    description:
      "Learn about colorectal cancer, its symptoms, risk factors, and the importance of early screening for better outcomes.",
    href: "/awareness/colon-cancer",
    icon: Microscope,
  },
  {
    title: "Pneumonia",
    description:
      "Understand pneumonia, its causes, warning signs, prevention strategies, and when to seek medical attention.",
    href: "/awareness/pneumonia",
    icon: Stethoscope,
  },
]

export default function AwarenessPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-gold text-xs tracking-widest uppercase">
                Health Education
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-4 text-balance">
                Disease Awareness
              </h1>
              <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
                Understand the conditions our AI models detect. Knowledge is the first step toward prevention.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((topic, i) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link href={topic.href} className="group block">
                  <div className="rounded-xl border border-border/50 bg-surface/50 p-8 transition-all duration-500 hover:border-gold/30 hover:bg-surface hover:shadow-xl hover:shadow-gold/5 hover:scale-[1.02]">
                    <div className="rounded-lg bg-gold/10 border border-gold/20 p-3 w-fit mb-5 group-hover:bg-gold/15 transition-colors duration-300">
                      <topic.icon className="h-6 w-6 text-gold" />
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                      {topic.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {topic.description}
                    </p>
                    <div className="flex items-center gap-2 text-gold text-sm font-medium">
                      Read More
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
