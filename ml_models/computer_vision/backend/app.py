import base64
import os

import cv2
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

# En producción pon ALLOWED_ORIGIN=https://tu-frontend.netlify.app
CORS(app, origins=os.environ.get("ALLOWED_ORIGIN", "*"))

# OpenCV ya trae el XML incluido, no hace falta copiarlo
CASCADE_PATH = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
face_cascade = cv2.CascadeClassifier(CASCADE_PATH)
if face_cascade.empty():
    raise RuntimeError("No se pudo cargar el clasificador Haar cascade")


@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.post("/api/detect")
def detect():
    data = request.get_json(silent=True) or {}
    image_b64 = data.get("image", "")
    if "," in image_b64:  # quita "data:image/jpeg;base64,"
        image_b64 = image_b64.split(",", 1)[1]

    try:
        buffer = np.frombuffer(base64.b64decode(image_b64), np.uint8)
        gray = cv2.imdecode(buffer, cv2.IMREAD_GRAYSCALE)
    except Exception:
        gray = None

    if gray is None:
        return jsonify(error="Imagen inválida"), 400

    faces = face_cascade.detectMultiScale(
        gray, scaleFactor=1.1, minNeighbors=5, minSize=(40, 40)
    )
    return jsonify(
        faces=[{"x": int(x), "y": int(y), "w": int(w), "h": int(h)} for x, y, w, h in faces],
        width=int(gray.shape[1]),
        height=int(gray.shape[0]),
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)
