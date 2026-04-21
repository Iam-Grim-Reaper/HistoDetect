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
    title: "What is Colon Cancer?",
    items: [
      "Colon cancer (colorectal cancer) begins in the large intestine and is one of the most common cancers worldwide.",
      "It typically starts as small, noncancerous polyps that can develop into cancer over time.",
      "When detected early, survival rates are significantly higher, making screening critical.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Common Symptoms",
    items: [
      "Persistent change in bowel habits (diarrhea, constipation, or stool consistency)",
      "Blood in stool or rectal bleeding",
      "Persistent abdominal discomfort such as cramps, gas, or pain",
      "Unexplained weight loss or fatigue",
      "Feeling that the bowel does not empty completely",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Risk Factors",
    items: [
      "Age over 50 (risk increases with age)",
      "Family history of colorectal cancer or polyps",
      "Personal history of inflammatory bowel disease",
      "Diet high in red or processed meats",
      "Sedentary lifestyle and obesity",
      "Smoking and heavy alcohol consumption",
    ],
  },
  {
    icon: Heart,
    title: "Prevention",
    items: [
      "Regular screening colonoscopies starting at age 45-50",
      "Maintain a diet rich in fruits, vegetables, and whole grains",
      "Regular physical activity (at least 30 minutes daily)",
      "Limit red and processed meat consumption",
      "Avoid smoking and limit alcohol intake",
      "Maintain a healthy weight",
    ],
  },
  {
    icon: Stethoscope,
    title: "When to See a Doctor",
    items: [
      "If you notice persistent changes in bowel habits lasting more than a few weeks",
      "If you find blood in your stool, even if it seems minor",
      "If you experience unexplained weight loss or persistent abdominal pain",
      "If you are over 45 and have not had a colonoscopy screening",
      "If you have a family history of colorectal cancer",
    ],
  },
]

export default function ColonCancerAwarenessPage() {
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
              Colon Cancer Awareness
            </h1>
            <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
              Understanding colorectal cancer is essential for early detection
              and prevention. Here is what you need to know.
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
              href="/detection/colon"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20"
            >
              Try Colon Cancer Detection
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
