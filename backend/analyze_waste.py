import tensorflow as tf
import numpy as np
from tensorflow.keras.preprocessing import image
import matplotlib.pyplot as plt
import json
import os

CLASS_FILE = "class_names.json"
MODEL_PATH = "waste_analyzer_model.h5"
TARGET_SIZE = (224, 224)

# 🔴 MUST MATCH TRAINING OUTPUT
# ---------------- LOAD CLASS NAMES ----------------
if not os.path.exists(CLASS_FILE):
    print("❌ class_names.json not found. Train the model first.")
    exit()

with open(CLASS_FILE, "r") as f:
    class_indices = json.load(f)
CLASS_NAMES = {v: k.replace("_", " ").title() for k, v in class_indices.items()}

def load_image(img_path):
    img = image.load_img(img_path, target_size=TARGET_SIZE)
    img = image.img_to_array(img) / 255.0
    img = np.expand_dims(img, axis=0)
    return img

def analyze_photo(img_path):
    model = tf.keras.models.load_model(MODEL_PATH)

    img = load_image(img_path)
    preds = model.predict(img)

    idx = np.argmax(preds[0])
    confidence = preds[0][idx] * 100
    waste = CLASS_NAMES[idx]

    print("\n--- RESULT ---")
    print("Waste Type :", waste)
    print("Confidence :", f"{confidence:.2f}%")

    # show image
    plt.imshow(image.load_img(img_path))
    plt.title(f"{waste} ({confidence:.2f}%)")
    plt.axis("off")
    plt.show()

if __name__ == "__main__":
    analyze_photo("test2.jpg")
