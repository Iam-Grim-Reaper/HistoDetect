"use client"

import { PageTransition } from "@/components/layout/page-transition"
import { DetectionInterface } from "@/components/detection/detection-interface"
import { predictPneumonia } from "@/lib/api"

export default function PneumoniaDetectionPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-20 px-6">
        <DetectionInterface
          title="Pneumonia Detection"
          diseaseType="pneumonia"
          onPredict={predictPneumonia}
        />
      </div>
    </PageTransition>
  )
}
