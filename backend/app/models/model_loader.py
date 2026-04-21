import json
from pathlib import Path
import torch
import torch.nn as nn
from torchvision.models import convnext_small, ConvNeXt_Small_Weights

class ModelBundle:
    def __init__(self, artifacts_dir: str, weights_name: str, class_map_name: str):
        self.artifacts_dir = Path(artifacts_dir)
        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        # load class mapping
        with open(self.artifacts_dir / class_map_name, "r") as f:
            self.class_to_idx = json.load(f)
        self.idx_to_class = {int(v): k for k, v in self.class_to_idx.items()}

        # build model + replace classifier head
        weights = ConvNeXt_Small_Weights.IMAGENET1K_V1
        self.model = convnext_small(weights=weights)
        in_features = self.model.classifier[2].in_features
        self.model.classifier[2] = nn.Linear(in_features, len(self.class_to_idx))

        # load trained weights
        state = torch.load(self.artifacts_dir / weights_name, map_location=self.device)
        self.model.load_state_dict(state)
        self.model.to(self.device).eval()
