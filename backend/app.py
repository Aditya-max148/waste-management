from flask import Flask, request, jsonify
from analyze import analyze_photo  # your existing code
import os

app = Flask(__name__)

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files["image"]
    path = "temp.jpg"
    file.save(path)

    result = analyze_photo(path)
    os.remove(path)

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
