"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, Eye, Layers } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PredictionResult } from "@/lib/api"

const thinkingPhrases = [
  "Analyzing cellular morphology…",
  "Scanning tissue structures…",
  "Running deep learning inference…",
  "Detecting abnormal patterns…",
  "Mapping cellular density…",
  "Evaluating tissue irregularities…",
]

interface DetectionInterfaceProps {
  title: string
  diseaseType: "colon" | "pneumonia"
  onPredict: (image: File) => Promise<PredictionResult>
}

type Stage = "idle" | "uploading" | "analyzing" | "result" | "error"

export function DetectionInterface({
  title,
  diseaseType,
  onPredict,
}: DetectionInterfaceProps) {
  const [stage, setStage] = useState<Stage>("idle")
  const [preview, setPreview] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [animatedConfidence, setAnimatedConfidence] = useState(0)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showHeatmap, setShowHeatmap] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Revoke previous object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  // Cycle thinking phrases while analyzing
  useEffect(() => {
    if (stage !== "analyzing") return
    const interval = setInterval(() => {
      setPhraseIdx((p) => (p + 1) % thinkingPhrases.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [stage])

  // Animate confidence safely on result
  useEffect(() => {
    if (stage !== "result" || !result) return
    const target = Math.round(((result.confidence ?? 0) as number) * 100)

    let current = 0
    const step = target / 40 || 1
    const interval = setInterval(() => {
      current += step
      if (current >= target) {
        setAnimatedConfidence(target)
        clearInterval(interval)
      } else {
        setAnimatedConfidence(Math.round(current))
      }
    }, 30)

    return () => clearInterval(interval)
  }, [stage, result])

  const reset = useCallback(() => {
    setStage("idle")
    setPreview(null)
    setResult(null)
    setAnimatedConfidence(0)
    setErrorMsg(null)
    setShowHeatmap(false)
    if (inputRef.current) inputRef.current.value = ""
  }, [])

  const handleFile = useCallback(
    async (f: File) => {
      if (!f.type.startsWith("image/")) return

      setErrorMsg(null)
      setResult(null)
      setAnimatedConfidence(0)
      setShowHeatmap(false)

      const url = URL.createObjectURL(f)
      setPreview(url)

      setStage("uploading")
      await new Promise((r) => setTimeout(r, 500))
      setStage("analyzing")

      try {
        const res = await onPredict(f)
        setResult(res)
        setStage("result")
      } catch (e: any) {
        setStage("error")
        setErrorMsg(
          e?.message ??
            "Prediction failed. Please try a different image or check the backend."
        )
      }
    },
    [onPredict]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      const f = e.dataTransfer.files?.[0]
      if (f) void handleFile(f)
    },
    [handleFile]
  )

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0]
      if (f) void handleFile(f)
    },
    [handleFile]
  )

  const riskIsHigh = (result?.riskLevel ?? "low") === "high"
  const confidencePercent = Math.round(((result?.confidence ?? 0) as number) * 100)

  // Heatmap image source (base64)
  const heatmapSrc =
    result?.heatmap ? `data:image/png;base64,${result.heatmap}` : null

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center mb-10">
        <span className="text-gold text-xs tracking-widest uppercase">
          {diseaseType === "colon" ? "Colon Cancer" : "Pneumonia"} Analysis
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 text-balance">
          {title}
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {/* IDLE */}
        {stage === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
              }}
              className={cn(
                "relative cursor-pointer rounded-xl border-2 border-dashed p-16 text-center transition-all duration-300",
                dragOver
                  ? "border-gold bg-gold/5 scale-[1.01]"
                  : "border-border/50 hover:border-gold/30"
              )}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                className="sr-only"
                aria-label="Upload medical image"
              />
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
              <p className="text-foreground text-base font-medium mb-1">
                Drag & Drop Medical Image
              </p>
              <p className="text-muted-foreground text-sm">
                or click to browse your files
              </p>
              <p className="text-muted-foreground/50 text-xs mt-3">
                Supports JPG, PNG
              </p>
            </div>
          </motion.div>
        )}

        {/* UPLOADING */}
        {stage === "uploading" && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-border/50 bg-surface/50 p-12 text-center"
          >
            <div className="h-1 w-48 mx-auto bg-border/30 rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full bg-gold rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
            <p className="text-muted-foreground text-sm">Uploading image…</p>
          </motion.div>
        )}

        {/* ANALYZING */}
        {stage === "analyzing" && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-border/50 bg-surface/50 p-12 text-center"
          >
            {preview && (
              <div className="mx-auto w-20 h-20 rounded-lg overflow-hidden border border-border/30 mb-6 opacity-60">
                <img
                  src={preview}
                  alt="Uploaded sample"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.p
                key={phraseIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-foreground text-sm font-medium"
              >
                {thinkingPhrases[phraseIdx]}
              </motion.p>
            </AnimatePresence>

            <p className="text-muted-foreground/50 text-xs mt-3">
              This may take a few moments
            </p>
          </motion.div>
        )}

        {/* ERROR */}
        {stage === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-border/50 bg-surface/50 p-12 text-center"
          >
            <p className="text-foreground font-medium mb-2">Prediction failed</p>
            <p className="text-muted-foreground text-sm mb-6">
              {errorMsg ?? "Unknown error"}
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:border-border/80"
            >
              <X className="h-3.5 w-3.5" />
              Try Again
            </button>
          </motion.div>
        )}

        {/* RESULT */}
        {stage === "result" && result?.prediction && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-border/50 bg-surface/50 overflow-hidden"
          >
            {preview && (
              <div className="relative aspect-video bg-background overflow-hidden">
                <img
                  src={preview}
                  alt="Analyzed medical image"
                  className="w-full h-full object-contain"
                />

                {/* Heatmap overlay */}
                <AnimatePresence>
                  {showHeatmap && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.65 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      {heatmapSrc ? (
                        <img
                          src={heatmapSrc}
                          alt="Grad-CAM heatmap"
                          className="w-full h-full object-contain opacity-60"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-black/30 text-white text-sm">
                          Heatmap not available (backend did not return it).
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Toggle buttons */}
                <div className="absolute top-4 right-4 flex items-center gap-1 rounded-lg border border-border/50 bg-background/80 backdrop-blur-sm overflow-hidden">
                  <button
                    onClick={() => setShowHeatmap(false)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-2 text-xs transition-colors duration-200",
                      !showHeatmap
                        ? "text-gold bg-gold/10"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Eye className="h-3 w-3" />
                    Original
                  </button>
                  <button
                    onClick={() => setShowHeatmap(true)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-2 text-xs transition-colors duration-200",
                      showHeatmap
                        ? "text-gold bg-gold/10"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Layers className="h-3 w-3" />
                    AI Highlight
                  </button>
                </div>
              </div>
            )}

            <div className="p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1">
                    Prediction
                  </p>

                  {/* Explicit cancer vs benign headline */}
                  <p
                    className={cn(
                      "text-sm font-medium mb-1",
                      result.cancerDetected ? "text-red-400" : "text-emerald-400"
                    )}
                  >
                    {result.cancerDetected
                      ? "Cancerous / Abnormal Tissue Detected"
                      : "No Cancer Detected (Benign/Normal)"}
                  </p>

                  <p
                    className={cn(
                      "font-serif text-2xl font-semibold",
                      riskIsHigh ? "text-red-400" : "text-emerald-400"
                    )}
                  >
                    {result.prediction ?? "Unknown"}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1">
                    Confidence
                  </p>
                  <p className="font-mono text-2xl font-semibold text-foreground">
                    {animatedConfidence}
                    <span className="text-muted-foreground text-lg">%</span>
                  </p>
                </div>
              </div>

              <div className="h-1.5 w-full bg-border/30 rounded-full overflow-hidden mb-6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePercent}%` }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                  className={cn(
                    "h-full rounded-full",
                    riskIsHigh ? "bg-red-400" : "bg-emerald-400"
                  )}
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-foreground text-sm font-medium mb-2">
                    AI Analysis Summary
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {result.explanation ?? "No explanation available."}
                  </p>
                </div>

                <div>
                  <h3 className="text-foreground text-sm font-medium mb-2">
                    Recommended Next Step
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {result.recommendation ?? "No recommendation available."}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8 pt-6 border-t border-border/30">
                <a
                  href={
                    diseaseType === "colon"
                      ? "/awareness/colon-cancer"
                      : "/awareness/pneumonia"
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold/10 border border-gold/20 px-5 py-2.5 text-sm text-gold hover:bg-gold/20"
                >
                  Learn About This Condition
                </a>
                <button
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:border-border/80 bg-transparent"
                >
                  <X className="h-3.5 w-3.5" />
                  Analyze Another Image
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
