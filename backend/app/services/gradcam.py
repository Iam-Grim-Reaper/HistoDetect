import torch
import torch.nn.functional as F


class GradCAM:
    """
    Grad-CAM for CNN-like models (ConvNeXt included).

    Outputs:
      - generate_gray(): returns a grayscale CAM [H, W] in [0,1] (torch on CPU)
      - generate_rgb_uint8(): returns a color CAM [H, W, 3] in uint8 (torch on CPU)
        using a JET-like colormap implemented in PyTorch (no cv2 dependency).
    """

    def __init__(self, model: torch.nn.Module, target_layer: torch.nn.Module):
        self.model = model
        self.target_layer = target_layer
        self.gradients = None
        self.activations = None
        self._register_hooks()

    def _register_hooks(self):
        def fwd_hook(module, inp, out):
            self.activations = out  # [B, C, h, w]

        def bwd_hook(module, grad_in, grad_out):
            self.gradients = grad_out[0]  # [B, C, h, w]

        self.target_layer.register_forward_hook(fwd_hook)

        # Prefer full backward hook if available
        if hasattr(self.target_layer, "register_full_backward_hook"):
            self.target_layer.register_full_backward_hook(bwd_hook)
        else:
            self.target_layer.register_backward_hook(bwd_hook)

    @staticmethod
    def _normalize_01(x: torch.Tensor) -> torch.Tensor:
        x_min = x.min()
        x_max = x.max()
        return (x - x_min) / (x_max - x_min + 1e-8)

    @staticmethod
    def _jet_colormap(cam01: torch.Tensor) -> torch.Tensor:
        """
        cam01: [H, W] in [0,1]
        returns: [H, W, 3] float in [0,1] approximating JET.
        """
        x = cam01.clamp(0, 1)

        # Piecewise "jet-like" mapping
        # r rises later, g peaks in middle, b starts high then drops
        r = (1.5 - torch.abs(4 * x - 3)).clamp(0, 1)
        g = (1.5 - torch.abs(4 * x - 2)).clamp(0, 1)
        b = (1.5 - torch.abs(4 * x - 1)).clamp(0, 1)

        return torch.stack([r, g, b], dim=-1)

    def generate_gray(self, input_tensor: torch.Tensor, class_idx: int) -> torch.Tensor:
        """
        input_tensor: [1, 3, H, W] on model device
        class_idx: target class index
        returns: cam_gray [H, W] float32 on CPU in [0,1]
        """
        self.gradients = None
        self.activations = None

        self.model.zero_grad(set_to_none=True)

        logits = self.model(input_tensor)  # [1, num_classes]
        score = logits[:, class_idx]
        score.backward(retain_graph=False)

        if self.gradients is None or self.activations is None:
            raise RuntimeError("GradCAM hooks did not capture gradients/activations.")

        grads = self.gradients
        acts = self.activations

        # weights: [1, C, 1, 1]
        weights = grads.mean(dim=(2, 3), keepdim=True)
        cam = (weights * acts).sum(dim=1, keepdim=True)  # [1, 1, h, w]
        cam = F.relu(cam)

        # upsample to input size
        H, W = input_tensor.shape[-2], input_tensor.shape[-1]
        cam = F.interpolate(cam, size=(H, W), mode="bilinear", align_corners=False)

        cam = cam.squeeze(0).squeeze(0)  # [H, W]
        cam = self._normalize_01(cam)

        return cam.detach().cpu().float()

    def generate_rgb_uint8(self, input_tensor: torch.Tensor, class_idx: int) -> torch.Tensor:
        """
        returns: cam_rgb [H, W, 3] uint8 on CPU (0..255)
        """
        cam_gray = self.generate_gray(input_tensor, class_idx)  # [H, W] 0..1
        cam_rgb01 = self._jet_colormap(cam_gray)  # [H, W, 3] 0..1
        cam_rgb255 = (cam_rgb01 * 255).round().clamp(0, 255).to(torch.uint8)
        return cam_rgb255
