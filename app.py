from flask import Flask, render_template, request, send_file, jsonify
from flask_cors import CORS
from rembg import remove
from PIL import Image
from io import BytesIO
import os

app = Flask(__name__)
CORS(app)

# Allowed image types
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}


def allowed_file(filename):
    """
    Check if uploaded file has a valid extension.
    """
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/remove-bg", methods=["POST"])
def remove_background():
    """
    Receives image, removes background,
    returns transparent PNG.
    """

    try:
        if "image" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["image"]

        if file.filename == "":
            return jsonify({"error": "No file selected"}), 400

        if not allowed_file(file.filename):
            return jsonify(
                {"error": "Only PNG, JPG, JPEG and WEBP files are allowed"}
            ), 400

        input_image = Image.open(file.stream)

        output = remove(input_image)

        img_io = BytesIO()
        output.save(img_io, format="PNG")
        img_io.seek(0)

        return send_file(
            img_io,
            mimetype="image/png",
            as_attachment=False
        )

    except Exception as e:
        return jsonify(
            {"error": f"Processing failed: {str(e)}"}
        ), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port)