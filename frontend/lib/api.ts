export type PredictionResult = {
  prediction: string
  confidence: number // 0..1
  cancerDetected: boolean
  riskLevel: "low" | "high"
  explanation: string
  recommendation: string
  heatmap?: string // base64 PNG (no data: prefix)
  topk?: Array<{ label: string; score: number }>
  raw?: any
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000"

function normalize(raw: any): PredictionResult {
  let topk: Array<{ label: string; score: number }> | undefined

  // Normalize top-k predictions (supports {class, prob} or {label, score} etc.)
  if (Array.isArray(raw?.topk)) {
    if (raw.topk.length > 0 && typeof raw.topk[0] === "object") {
      topk = raw.topk.map((x: any) => ({
        label: String(x.label ?? x.class ?? x.name ?? ""),
        score: Number(x.score ?? x.prob ?? x.confidence ?? 0),
      }))
    } else if (Array.isArray(raw.topk[0])) {
      topk = raw.topk.map((pair: any[]) => ({
        label: String(pair?.[0] ?? ""),
        score: Number(pair?.[1] ?? 0),
      }))
    }
  }

  // Primary prediction (supports backend keys predicted_class/probability)
  const prediction = String(
    raw?.prediction ??
      raw?.predicted_class ??
      raw?.label ??
      topk?.[0]?.label ??
      "Unknown"
  )

  // Confidence (supports backend keys probability / prob / confidence)
  const confidenceRaw =
    raw?.confidence ??
    raw?.probability ??
    raw?.score ??
    raw?.prob ??
    topk?.[0]?.score ??
    0

  const confidenceNum = Number(confidenceRaw)
  const confidence = Number.isFinite(confidenceNum) ? confidenceNum : 0

  // Heatmap (base64 png)
  const heatmap =
    typeof raw?.heatmap === "string" && raw.heatmap.length > 0
      ? raw.heatmap
      : undefined

  // Decision layer
  const cancerKeywords = [
    "adenocarcinoma",
    "squamous",
    "carcinoma",
    "malignant",
    "cancer",
    "pneumonia",
    "positive",
    "abnormal",
  ]

  const cancerDetected = cancerKeywords.some((kw) =>
    prediction.toLowerCase().includes(kw)
  )

  const riskLevel: "low" | "high" = cancerDetected ? "high" : "low"

  const explanation =
    raw?.explanation ??
    (cancerDetected
      ? `The AI model detected features consistent with "${prediction}". This suggests abnormal or malignant tissue patterns with ${(confidence * 100).toFixed(
          1
        )}% confidence.`
      : `The AI model did not detect malignant patterns. The tissue appears consistent with "${prediction}" with ${(confidence * 100).toFixed(
          1
        )}% confidence.`)

  const recommendation =
    raw?.recommendation ??
    (cancerDetected
      ? "Please consult a qualified healthcare professional for confirmatory diagnostic testing and clinical evaluation."
      : "If symptoms persist or clinical concern exists, consider consulting a healthcare professional for further guidance.")

  return {
    prediction,
    confidence,
    cancerDetected,
    riskLevel,
    explanation,
    recommendation,
    heatmap,
    topk,
    raw,
  }
}

async function postPredict(image: File, topk = 3): Promise<PredictionResult> {
  const form = new FormData()
  form.append("file", image)

  const url = new URL(`${API_BASE}/predict`)
  url.searchParams.set("topk", String(topk))

  const res = await fetch(url.toString(), {
    method: "POST",
    body: form,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Predict failed (${res.status}): ${text}`)
  }

  const raw = await res.json()
  return normalize(raw)
}

export function predictColonCancer(image: File) {
  return postPredict(image, 3)
}

export function predictPneumonia(image: File) {
  return postPredict(image, 3)
}
