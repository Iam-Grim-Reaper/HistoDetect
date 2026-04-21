import io
import base64
from io import BytesIO

import torch
from PIL import Image

from app.utils.preprocessing import val_tfm
from app.services.gradcam import GradCAM


def _find_last_conv_layer(model: torch.nn.Module) -> torch.nn.Module:
    """
    Finds the last nn.Conv2d layer in the model.
    ConvNeXt-Small (torchvision) includes conv layers inside its blocks.
    This is a robust default for Grad-CAM target layer selection.
    """
    last_conv = None
    for m in model.modules():
        if isinstance(m, torch.nn.Conv2d):
            last_conv = m
    if last_conv is None:
        raise RuntimeError("Could not find a Conv2d layer in the model for Grad-CAM.")
    return last_conv


def predict_topk(bundle, image_bytes: bytes, topk: int = 3):
    """
    ConvNeXt-Small inference + Grad-CAM explainability.

    Returns:
      - predicted_class
      - probability (top-1)
      - topk list
      - heatmap (base64 PNG, RGB colormap)
      - device
    """

    # -----------------------------
    # 1) Load & preprocess
    # -----------------------------
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    x = val_tfm(img).unsqueeze(0).to(bundle.device)

    # Ensure model is in eval mode
    bundle.model.eval()

    # -----------------------------
    # 2) Inference (no gradients)
    # -----------------------------
    with torch.no_grad():
        logits = bundle.model(x)
        probs = torch.softmax(logits, dim=1).squeeze(0)

        topk = max(1, min(topk, probs.numel()))
        vals, idxs = torch.topk(probs, k=topk)

        pred_idx = int(idxs[0].item())
        pred_class = bundle.idx_to_class[pred_idx]
        confidence = float(vals[0].item())

        vals_cpu = vals.detach().cpu()
        idxs_cpu = idxs.detach().cpu()

    # -----------------------------
    # 3) Grad-CAM (needs gradients)
    # -----------------------------
    target_layer = _find_last_conv_layer(bundle.model)
    cam = GradCAM(model=bundle.model, target_layer=target_layer)

    # Enable gradients only for CAM computation
    with torch.enable_grad():
        # New: RGB heatmap (uint8) using a colormap
        heatmap_rgb = cam.generate_rgb_uint8(x, class_idx=pred_idx)  # [H,W,3] uint8 CPU

    # Convert RGB heatmap -> PNG base64
    heatmap_img = Image.fromarray(heatmap_rgb.numpy(), mode="RGB")
    buf = BytesIO()
    heatmap_img.save(buf, format="PNG")
    heatmap_b64 = base64.b64encode(buf.getvalue()).decode("utf-8")

    return {
        "predicted_class": pred_class,
        "probability": confidence,
        "topk": [
            {"class": bundle.idx_to_class[int(i.item())], "prob": float(v.item())}
            for v, i in zip(vals_cpu, idxs_cpu)
        ],
        "heatmap": heatmap_b64,
        "device": str(bundle.device),
    }
