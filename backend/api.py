from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from tensorflow.keras.preprocessing import image
import json
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

MODEL_PATH = "waste_analyzer_model.h5"
CLASS_FILE = "class_names.json"
TARGET_SIZE = (224, 224)

model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_FILE) as f:
    class_indices = json.load(f)

CLASS_NAMES = {v: k.replace("_", " ").title() for k, v in class_indices.items()}

def preprocess(img_path):
    img = image.load_img(img_path, target_size=TARGET_SIZE)
    arr = image.img_to_array(img)
    arr = np.expand_dims(arr, axis=0)
    return arr / 255.0

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    img_path = "temp.jpg"
    file.save(img_path)

    img = preprocess(img_path)
    preds = model.predict(img)[0]

    idx = int(np.argmax(preds))
    confidence = float(preds[idx] * 100)
    label = CLASS_NAMES[idx]

    return jsonify({
        "wasteType": label,
        "confidence": round(confidence, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)
