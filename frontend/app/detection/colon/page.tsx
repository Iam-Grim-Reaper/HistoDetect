"use client"

import { PageTransition } from "@/components/layout/page-transition"
import { DetectionInterface } from "@/components/detection/detection-interface"
import { predictColonCancer } from "@/lib/api"

export default function ColonDetectionPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20 px-6">
        <DetectionInterface
          title="Colon Cancer Detection"
          diseaseType="colon"
          onPredict={predictColonCancer}
        />
      </div>
    </PageTransition>
  )
}
