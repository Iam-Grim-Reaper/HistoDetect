"use client"

import { motion } from "framer-motion"
import { AlertCircle, Lightbulb, Upload, Cpu, BarChart3 } from "lucide-react"
import { PageTransition } from "@/components/layout/page-transition"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const pipelineSteps = [
  {
    icon: Upload,
    title: "Upload",
    description: "Submit a histopathology or chest image through our secure interface.",
  },
  {
    icon: Cpu,
    title: "Deep Learning Model",
    description: "The image is processed through convolutional neural networks trained on medical datasets.",
  },
  {
    icon: BarChart3,
    title: "Prediction",
    description: "Receive a classification result with confidence score and AI-highlighted regions.",
  },
]

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-20"
          >
            <span className="text-gold text-xs tracking-widest uppercase">
              About the Platform
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-4 text-balance">
              Intelligent Disease Detection
            </h1>
            <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
              HistAI leverages state-of-the-art deep learning to assist in the
              early detection of life-threatening diseases through histopathology
              image analysis.
            </p>
          </motion.div>

          {/* The Problem */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row gap-8 mb-20">
              <div className="flex-1 rounded-xl border border-border/50 bg-surface/50 p-8">
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-2.5 w-fit mb-5">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-foreground mb-3">
                  The Problem
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Delayed detection of diseases like colon cancer and pneumonia
                  costs lives every day. Manual analysis of histopathology slides
                  is time-intensive and subject to human variability.
                </p>
                <ul className="space-y-2">
                  {[
                    "Pathologist shortages in many healthcare systems",
                    "High volume of slides to be analyzed daily",
                    "Diagnostic delays lead to worse patient outcomes",
                    "Subjectivity in manual microscopic analysis",
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground text-sm flex items-start gap-2"
                    >
                      <span className="shrink-0 mt-1.5 h-1 w-1 rounded-full bg-red-400/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex-1 rounded-xl border border-border/50 bg-surface/50 p-8">
                <div className="rounded-lg bg-gold/10 border border-gold/20 p-2.5 w-fit mb-5">
                  <Lightbulb className="h-5 w-5 text-gold" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-foreground mb-3">
                  Our Solution
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  HistAI provides AI-powered histopathology analysis that
                  assists medical professionals in detecting colon cancer and
                  pneumonia with speed and precision.
                </p>
                <ul className="space-y-2">
                  {[
                    "Deep learning models trained on thousands of annotated images",
                    "Instant predictions with confidence scoring",
                    "AI-highlighted regions showing model attention areas",
                    "Structured for seamless integration into clinical workflows",
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground text-sm flex items-start gap-2"
                    >
                      <span className="shrink-0 mt-1.5 h-1 w-1 rounded-full bg-gold/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* How It Works Pipeline */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-xs tracking-widest uppercase">
                Architecture
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3">
                How It Works
              </h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-col md:flex-row items-stretch gap-6">
            {pipelineSteps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.1} className="flex-1">
                <div className="h-full rounded-xl border border-border/50 bg-surface/50 p-6 text-center">
                  <div className="inline-flex items-center justify-center rounded-xl bg-gold/10 border border-gold/20 p-3 mb-4">
                    <step.icon className="h-5 w-5 text-gold" />
                  </div>
                  <div className="text-muted-foreground/30 text-xs font-mono mb-2">
                    Step {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-foreground text-base font-medium mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Connectors for desktop */}
          <ScrollReveal>
            <div className="hidden md:flex items-center justify-center gap-0 -mt-[88px] mb-20 pointer-events-none">
              <div className="flex-1" />
              <div className="w-6 h-px bg-border/50" />
              <div className="flex-1" />
              <div className="w-6 h-px bg-border/50" />
              <div className="flex-1" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  )
}
