"use client"

import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { PageTransition } from "@/components/layout/page-transition"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { cn } from "@/lib/utils"

type TeamMember = {
  name: string
  role: string
  domain: string
  bio: string
  imageSrc: string
  variant?: "student" | "guide"
}

const teamMembers: TeamMember[] = [
  {
    name: "Dr. P. Ram Babu",
    role: "Project Guide",
    domain: "Associate Professor",
    bio: "Provided academic guidance, review feedback, and direction for building a robust, explainable AI pipeline for histopathology-based detection.",
    imageSrc: "/team/babu.jpeg",
    variant: "guide",
  },
  {
    name: "Shriyans Denis",
    role: "Team Lead",
    domain: "Backend Developer",
    bio: "Designed the FastAPI backend, model serving pipeline, API contracts, and end-to-end integration between frontend and inference.",
    imageSrc: "/team/shriyans.jpeg",
    variant: "student",
  },
  {
    name: "Raheem Shaik",
    role: "Frontend Developer",
    domain: "Frontend Developer",
    bio: "Implemented the Next.js UI, detection flows, and user-friendly interfaces including result visualization and page-level UX.",
    imageSrc: "/team/raheem.jpeg",
    variant: "student",
  },
  {
    name: "Pranay Reddy",
    role: "Testing Developer",
    domain: "Testing / Validation",
    bio: "Created validation flows, test cases, and reliability checks to ensure stable predictions and consistent UI-to-API behavior.",
    imageSrc: "/team/pranay.jpeg",
    variant: "student",
  },
  {
    name: "Om Khune",
    role: "Testing Developer",
    domain: "Testing / Validation",
    bio: "Performed model-output verification, regression testing, and ensured correct behavior across different images and scenarios.",
    imageSrc: "/team/om.jpeg",
    variant: "student",
  },
]

type StatCard =
  | {
      key: "institution" | "branch"
      label: string
      value: string
      description: string
      interactive?: false
    }
  | {
      key: "counselor"
      label: string
      value: string
      description: string
      interactive: true
    }

export default function TeamPage() {
  const [openCounselor, setOpenCounselor] = useState(false)
  const [flip, setFlip] = useState(false)

  const stats: StatCard[] = useMemo(
    () => [
      {
        key: "institution",
        label: "Institution",
        value: "VJIT",
        description: "Vidya Jyothi Institute of Technology",
      },
      {
        key: "branch",
        label: "Branch",
        value: "AI",
        description: "Artificial Intelligence",
      },
      {
        key: "counselor",
        label: "Academic Counselor",
        value: "Mrs. Soumya Srikande",
        description: "Academic support & coordination",
        interactive: true,
      },
    ],
    []
  )

  // Close on Esc
  useEffect(() => {
    if (!openCounselor) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenCounselor(false)
        setFlip(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openCounselor])

  const openModal = () => {
    setOpenCounselor(true)
    setFlip(false)
    setTimeout(() => setFlip(true), 220)
  }

  const closeModal = () => {
    setFlip(false)
    setTimeout(() => setOpenCounselor(false), 220)
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <span className="text-gold text-xs tracking-widest uppercase">
              Our Team
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-4 text-balance">
              Built by Students
            </h1>

            <p className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed">
              This project was built by four students from{" "}
              <span className="text-foreground/90 font-medium">
                Vidya Jyothi Institute of Technology (VJIT)
              </span>{" "}
              —{" "}
              <span className="text-foreground/90 font-medium">
                Artificial Intelligence
              </span>
              , under the guidance of{" "}
              <span className="text-foreground/90 font-medium">
                Dr. P. Ram Babu
              </span>
              .
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-24">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.06, y: -4 }}
                transition={{
                  duration: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1 + i * 0.06,
                }}
                className={cn(
                  "group rounded-xl border border-border/50 bg-surface/50 p-6 text-center",
                  "transition-all duration-500 hover:border-gold/20 hover:bg-surface"
                )}
              >
                <div className="mx-auto mb-4 h-16 w-16 rounded-full overflow-hidden border border-border/50 bg-surface-elevated group-hover:border-gold/20 transition-colors duration-300">
                  <Image
                    src={member.imageSrc}
                    alt={`${member.name} photo`}
                    width={64}
                    height={64}
                    className="h-16 w-16 object-cover"
                    priority={member.variant === "guide"}
                  />
                </div>

                <h3 className="text-foreground text-base font-medium mb-0.5">
                  {member.name}
                </h3>

                <p className="text-gold text-xs font-medium mb-1">
                  {member.role}
                </p>

                <span className="inline-block text-muted-foreground text-[10px] uppercase tracking-widest border border-border/30 rounded-full px-2.5 py-0.5 mb-3">
                  {member.domain}
                </span>

                <p className="text-muted-foreground text-xs leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Academic Details */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-gold text-xs tracking-widest uppercase">
                Project Context
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3">
                Academic Details
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {stats.map((stat, i) => {
              const isCounselor = stat.key === "counselor"

              return (
                <ScrollReveal key={stat.key} delay={i * 0.1}>
                  <motion.div
                    whileHover={isCounselor ? { scale: 1.02 } : undefined}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => {
                      if (isCounselor) openModal()
                    }}
                    onClick={() => {
                      if (isCounselor) openModal()
                    }}
                    className={cn(
                      "rounded-xl border border-border/50 bg-surface/50 p-6 text-center",
                      "transition-all duration-500 hover:border-gold/20",
                      isCounselor
                        ? "cursor-pointer min-h-[190px] md:min-h-[200px] h-full flex flex-col justify-center"
                        : "min-h-[190px] md:min-h-[200px] h-full flex flex-col justify-center"
                    )}
                    role={isCounselor ? "button" : undefined}
                    tabIndex={isCounselor ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (!isCounselor) return
                      if (e.key === "Enter" || e.key === " ") openModal()
                    }}
                  >
                    <p
                      className={cn(
                        "font-mono font-semibold text-foreground mb-2 leading-tight",
                        isCounselor ? "text-2xl md:text-3xl" : "text-3xl md:text-3xl"
                      )}
                    >
                      {stat.value}
                    </p>

                    <p className="text-gold text-sm font-medium mb-2">
                      {stat.label}
                    </p>

                    <p className="text-muted-foreground text-xs">
                      {stat.description}
                    </p>

                    {isCounselor && (
                      <p className="text-muted-foreground/70 text-[11px] mt-4">
                        Hover / click to view message
                      </p>
                    )}
                  </motion.div>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Footer note */}
          <div className="mt-14 text-center text-muted-foreground text-xs">
            <p>
              College: Vidya Jyothi Institute of Technology (VJIT) • Branch:
              Artificial Intelligence • Project Guide: Dr. P. Ram Babu • Academic
              Counselor: Mrs. Soumya Srikande
            </p>
          </div>
        </div>

        <AnimatePresence>
          {openCounselor && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                onClick={closeModal}
              />

              <motion.div
                key="modal"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-50 flex items-center justify-center px-6"
                onMouseLeave={closeModal}
              >
                <div className="relative w-full max-w-3xl" style={{ perspective: 1200 }}>
                  {/* ✅ ONLY CHANGE: give the flip wrapper a fixed height */}
                  <motion.div
                    animate={{ rotateY: flip ? 180 : 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-[620px] md:h-[700px] lg:h-[760px]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* FRONT */}
                    <div
                      className="h-full rounded-2xl border border-border/50 bg-surface/95 p-10 shadow-xl"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      <div className="text-center">
                        <span className="text-gold text-xs tracking-widest uppercase">
                          Academic Counselor
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3">
                          Mrs. Soumya Srikande
                        </h3>
                        <p className="text-muted-foreground text-sm mt-2">
                          Assistant Professor • Artificial Intelligence
                        </p>

                        <div className="mt-6 rounded-xl border border-border/40 bg-surface/70 p-6">
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            A short appreciation note and profile will appear next.
                          </p>
                        </div>

                        <p className="text-muted-foreground/70 text-xs mt-5">
                          (Flip in progress…)
                        </p>
                      </div>
                    </div>

                    {/* BACK */}
                    <div
                      className="absolute inset-0 h-full rounded-2xl border border-border/50 bg-surface/95 shadow-xl"
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      <div className="p-10 h-full">
                        <div className="rounded-xl h-full">
                          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start h-full">
                            <div className="shrink-0">
                              <div className="h-36 w-36 rounded-2xl overflow-hidden border border-border/50 bg-surface-elevated">
                                <Image
                                  src="/team/sowmya.jpeg" // <-- REPLACE THIS PATH with your real photo
                                  alt="Mrs. Soumya Srikande photo"
                                  width={144}
                                  height={144}
                                  className="h-36 w-36 object-cover"
                                  priority
                                />
                              </div>
                            </div>

                            <div className="w-full h-full">
                              {/* Keep scroll behavior, but now you have more vertical room */}
                              <div className="max-h-full overflow-auto pr-2">
                                <span className="text-gold text-xs tracking-widest uppercase">
                                  Appreciation
                                </span>

                                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-2">
                                  Mrs. Soumya Srikande
                                </h3>

                                <p className="text-muted-foreground text-sm mt-1">
                                  Assistant Professor • Artificial Intelligence
                                </p>

                                <div className="mt-5 space-y-4">
                                  <p className="text-muted-foreground text-sm leading-relaxed">
                                    Mrs. Soumya Srikande has been incredibly supportive
                                    to us from the 1st year — always approachable,
                                    encouraging, and consistently guiding us in the right
                                    direction.
                                  </p>
                                  <p className="text-muted-foreground text-sm leading-relaxed">
                                    We are truly grateful to have her as our Academic
                                    Coordinator. Her dedication, patience, and motivation
                                    played an important role in helping us stay focused
                                    and confident throughout our journey.
                                  </p>
                                  <p className="text-muted-foreground text-sm leading-relaxed">
                                    Thank you, ma’am, for your constant support and for being
                                    a strong pillar for the AI branch.
                                  </p>
                                </div>

                                <div className="mt-7 text-xs text-muted-foreground/70">
                                  Move the cursor out of this card (or click outside) to close.
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* END BACK */}
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
