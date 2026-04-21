"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Microscope, Stethoscope, Upload, Cpu, BarChart3, ArrowRight } from "lucide-react"
import { PageTransition } from "@/components/layout/page-transition"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const detectionTypes = [
  {
    title: "Colon Cancer Detection",
    description:
      "Analyze histopathology tissue samples for colonic malignancies using deep learning models trained on thousands of annotated pathology slides.",
    href: "/detection/colon",
    icon: Microscope,
    tags: ["Histopathology", "Tissue Analysis", "Deep Learning"],
  },
  {
    title: "Pneumonia Detection",
    description:
      "Evaluate chest imaging for signs of pneumonia through AI-powered pattern recognition trained on verified medical imaging datasets.",
    href: "/detection/pneumonia",
    icon: Stethoscope,
    tags: ["Chest Imaging", "Pattern Recognition", "CNN Model"],
  },
]

const steps = [
  {
    icon: Upload,
    title: "Upload Image",
    description: "Drag and drop or select a histopathology or chest image for analysis.",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Our deep learning model processes the image through multiple neural network layers.",
  },
  {
    icon: BarChart3,
    title: "Instant Results",
    description: "Receive prediction, confidence score, and AI-highlighted regions within seconds.",
  },
]

export default function DetectionPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-gold text-xs tracking-widest uppercase">
                Detection Hub
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-4 text-balance">
                Choose Detection Type
              </h1>
              <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
                Select a disease detection module to begin AI-powered analysis of your medical images.
              </p>
            </motion.div>
          </div>

          {/* Detection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {detectionTypes.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link href={type.href} className="group block">
                  <div className="relative rounded-xl border border-border/50 bg-surface/50 p-8 transition-all duration-500 hover:border-gold/30 hover:bg-surface hover:shadow-xl hover:shadow-gold/5 hover:scale-[1.02]">
                    <div className="flex items-start gap-5">
                      <div className="shrink-0 rounded-lg bg-gold/10 border border-gold/20 p-3 transition-colors duration-300 group-hover:bg-gold/15">
                        <type.icon className="h-6 w-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h2 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                          {type.title}
                        </h2>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {type.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {type.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs text-muted-foreground border border-border/50 rounded-full px-3 py-1"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-gold text-sm font-medium">
                          Begin Analysis
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Disclaimer */}
          <ScrollReveal>
            <div className="rounded-lg border border-border/30 bg-surface/30 p-5 mb-20">
              <p className="text-muted-foreground text-xs leading-relaxed text-center">
                This system assists medical analysis and is not a replacement for professional diagnosis.
                Always consult qualified healthcare professionals for medical decisions.
              </p>
            </div>
          </ScrollReveal>

          {/* How It Works */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-xs tracking-widest uppercase">
                Pipeline
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3">
                How It Works
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.1}>
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center rounded-xl bg-surface border border-border/50 p-4 mb-5">
                    <step.icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-muted-foreground/30 text-xs font-mono mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-foreground text-base font-medium mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 -right-4 w-8">
                      <div className="h-px bg-border/50 w-full" />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
