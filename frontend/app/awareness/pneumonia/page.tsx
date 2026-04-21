"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Info,
  AlertTriangle,
  ShieldCheck,
  Heart,
  Stethoscope,
  ArrowLeft,
} from "lucide-react"
import { PageTransition } from "@/components/layout/page-transition"
import { AwarenessCard } from "@/components/awareness/awareness-card"

const sections = [
  {
    icon: Info,
    title: "What is Pneumonia?",
    items: [
      "Pneumonia is an infection that inflames the air sacs in one or both lungs, which may fill with fluid.",
      "It can be caused by bacteria, viruses, or fungi and ranges in severity from mild to life-threatening.",
      "It is especially dangerous for infants, elderly individuals, and those with weakened immune systems.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Common Symptoms",
    items: [
      "Chest pain when breathing or coughing",
      "Persistent cough, which may produce phlegm",
      "Fatigue and difficulty breathing",
      "Fever, sweating, and chills",
      "Nausea, vomiting, or diarrhea",
      "Confusion or changes in mental awareness (especially in older adults)",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Risk Factors",
    items: [
      "Age (children under 2 and adults over 65)",
      "Being hospitalized, especially in intensive care",
      "Chronic diseases such as asthma, COPD, or heart disease",
      "Weakened or suppressed immune system",
      "Smoking damages the body's natural defenses against respiratory infections",
    ],
  },
  {
    icon: Heart,
    title: "Prevention",
    items: [
      "Get vaccinated (pneumococcal and flu vaccines)",
      "Practice good hygiene (regular handwashing)",
      "Avoid smoking and limit exposure to secondhand smoke",
      "Maintain a healthy lifestyle with proper nutrition and rest",
      "Manage chronic conditions effectively",
    ],
  },
  {
    icon: Stethoscope,
    title: "When to See a Doctor",
    items: [
      "If you have difficulty breathing or chest pain",
      "If you have a persistent fever of 102\u00b0F (39\u00b0C) or higher",
      "If you have a persistent cough, especially if producing pus",
      "If you are in a high-risk group and develop cold or flu symptoms",
      "If symptoms persist or worsen despite treatment",
    ],
  },
]

export default function PneumoniaAwarenessPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <Link
              href="/awareness"
              className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-gold transition-colors duration-200 mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Awareness
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-14"
          >
            <span className="text-gold text-xs tracking-widest uppercase">
              Health Education
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-4 text-balance">
              Pneumonia Awareness
            </h1>
            <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
              Pneumonia is a leading cause of hospitalization. Understanding its
              signs and prevention can be lifesaving.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section, i) => (
              <AwarenessCard
                key={section.title}
                icon={section.icon}
                title={section.title}
                items={section.items}
                index={i}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <Link
              href="/detection/pneumonia"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20"
            >
              Try Pneumonia Detection
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
