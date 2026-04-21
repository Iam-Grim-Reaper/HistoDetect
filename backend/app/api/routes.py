from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.inference import predict_topk

router = APIRouter()

@router.get("/health")
def health():
    return {"status": "ok"}

@router.post("/predict")
async def predict(file: UploadFile = File(...), topk: int = 3):
    if file.content_type not in ("image/jpeg", "image/png", "image/jpg"):
        raise HTTPException(status_code=400, detail="Upload JPG/PNG.")
    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file.")
    # bundle is injected via app.state in main.py
    from fastapi import Request
    raise HTTPException(status_code=500, detail="Route not mounted correctly (missing Request).")
