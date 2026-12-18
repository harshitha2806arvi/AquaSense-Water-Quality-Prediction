
import json
import joblib
from tensorflow.keras.models import load_model

model = load_model("water_quality_model.keras", compile=False)
scaler = joblib.load("scaler.pkl")
encoder = joblib.load("label_encoder.pkl")

layers = []

for layer in model.layers:
    weights = layer.get_weights()

    if len(weights) == 2:
        layers.append({
            "weights": weights[0].tolist(),
            "bias": weights[1].tolist(),
            "activation": layer.activation.__name__
        })

data = {
    "layers": layers,
    "mean": scaler.mean_.tolist(),
    "scale": scaler.scale_.tolist(),
    "classes": encoder.classes_.tolist()
}

with open("frontend/public/model.json", "w") as f:
    json.dump(data, f)

print("MODEL EXPORTED SUCCESSFULLY!")
