from fastapi import FastAPI, File, UploadFile # type: ignore
from fastapi.responses import JSONResponse # type: ignore
from fastapi.middleware.cors import CORSMiddleware # type: ignore
import numpy as np # type: ignore
import tensorflow as tf # type: ignore
from io import BytesIO
from PIL import Image # type: ignore
import os

# Define constants
MODEL_PATH = "dataset/animals_classification_model_new_dataset_sgd_optimizer_v2.h5"

# App initialization
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Check if model exists
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model file not found at: {MODEL_PATH}")

# Load model
print(f"Loading model from: {MODEL_PATH}")
model = tf.keras.models.load_model(MODEL_PATH)
print("Model loaded successfully!")
input_shape = model.input_shape[1:3]

class_names = ['butterfly', "cat", "chicken", 'cow', "dog", 'elephant', "horse", "sheep", "spider", "squirrel"]

def preprocess_image(image_bytes):
    img = Image.open(BytesIO(image_bytes)).convert("RGB")
    img = img.resize(input_shape)
    img_array = np.array(img) / 255.0
    return np.expand_dims(img_array, axis=0)

def predict(image_array):
    prediction = model.predict(image_array)
    predicted_class = int(np.argmax(prediction))
    confidence = float(prediction[0][predicted_class])
    return class_names[predicted_class], confidence

@app.post("/predict")
async def predict_image(file: UploadFile = File(...)):
    contents = await file.read()
    x = preprocess_image(contents)
    predicted_label, confidence = predict(x)
    return JSONResponse(content={
        "prediction": predicted_label,
        "confidence": f"{confidence:.4f}"
    })
