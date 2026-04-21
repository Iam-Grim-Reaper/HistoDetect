from fastapi import FastAPI, UploadFile, File, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.models.model_loader import ModelBundle
from app.services.inference import predict_topk

app = FastAPI(title="HistoDetect API", version="1.0")


# ---- CORS ----
# For local dev, you MUST allow your frontend origin (usually http://localhost:3000).
# settings.ALLOW_ORIGINS should be a list like:
# ["http://localhost:3000", "http://127.0.0.1:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allow_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---- Startup: load model once ----
@app.on_event("startup")
def load_model():
    app.state.bundle = ModelBundle(
        artifacts_dir=settings.ARTIFACTS_DIR,
        weights_name=settings.MODEL_WEIGHTS,
        class_map_name=settings.CLASS_MAP,
    )


@app.get("/health")
def health():
    # Defensive: in case startup failed for any reason
    bundle = getattr(app.state, "bundle", None)
    if bundle is None:
        return {"status": "error", "detail": "Model not loaded"}
    return {"status": "ok", "device": bundle.device}


@app.post("/predict")
async def predict(
    request: Request,
    file: UploadFile = File(...),
    topk: int = 3,
):
    if file.content_type not in ("image/jpeg", "image/png", "image/jpg"):
        raise HTTPException(status_code=400, detail="Upload JPG/PNG.")

    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file.")

    # IMPORTANT: uses the model loaded at startup
    bundle = getattr(request.app.state, "bundle", None)
    if bundle is None:
        raise HTTPException(status_code=500, detail="Model not loaded on server.")

    return predict_topk(bundle, data, topk=topk)
