"use client"

import { HeroSection } from "@/components/landing/hero-section"
import { PageTransition } from "@/components/layout/page-transition"

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
    </PageTransition>
  )
}
