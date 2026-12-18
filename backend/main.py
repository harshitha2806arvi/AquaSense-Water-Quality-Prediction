
from pathlib import Path
import joblib
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tensorflow.keras.models import load_model

BASE_DIR = Path(__file__).resolve().parent.parent

model = load_model(BASE_DIR / "water_quality_model.keras")
scaler = joblib.load(BASE_DIR / "scaler.pkl")
encoder = joblib.load(BASE_DIR / "label_encoder.pkl")

app = FastAPI(title="AquaSense API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class WaterInput(BaseModel):
    ph: float
    turbidity: float
    do_mgL: float

@app.get("/")
def home():
    return {"message": "AquaSense API is running!"}

@app.post("/predict")
def predict(data: WaterInput):
    values = np.array([[
        data.ph,
        data.turbidity,
        data.do_mgL
    ]])

    scaled_values = scaler.transform(values)
    probabilities = model.predict(scaled_values, verbose=0)[0]

    predicted_index = int(np.argmax(probabilities))
    predicted_class = encoder.inverse_transform([predicted_index])[0]
    confidence = float(probabilities[predicted_index] * 100)

    return {
        "prediction": str(predicted_class),
        "confidence": round(confidence, 2),
        "probabilities": {
            str(label): round(float(probability) * 100, 2)
            for label, probability in zip(encoder.classes_, probabilities)
        }
    }
