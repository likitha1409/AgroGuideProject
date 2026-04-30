# app/app.py

import os
from flask import Flask, render_template, request, url_for, redirect
from werkzeug.utils import secure_filename
from chatbot import analyze_file_and_generate, allowed_file 

app = Flask(__name__)

UPLOAD_FOLDER = 'static'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return redirect(url_for('index'))

    file = request.files["file"]
    if file.filename == "":
        return redirect(url_for('index'))

    if not allowed_file(file.filename):
        return render_template("result.html", result={"class": "Error", "ai_generated": "Invalid file type. Please upload a PNG, JPG, or JPEG image.", "image_path": ""})

    filename = secure_filename(file.filename)
    save_dir = os.path.join(os.path.dirname(__file__), app.config['UPLOAD_FOLDER'])
    os.makedirs(save_dir, exist_ok=True)
    save_path = os.path.join(save_dir, filename)
    
    # Save file to disk
    file.save(save_path)
    
    # CRITICAL FIX: Reset the file pointer to the start before AI analysis
    file.seek(0) 

    # Analyze + generate AI structured output using the constrained logic
    label, score, parsed = analyze_file_and_generate(file)

    result = {
        "diagnosis": label,
        "score": score,
        "parsed": parsed if isinstance(parsed, dict) else {"raw": parsed},
        "image_path": url_for('static', filename=filename)
    }

    # If client expects JSON (e.g., AJAX), return JSON; otherwise render HTML
    if request.headers.get('Accept') == 'application/json' or request.is_json:
        from flask import jsonify
        return jsonify(result)

    return render_template("result.html", result=result)

if __name__ == "__main__":
    os.makedirs(os.path.join(os.path.dirname(__file__), UPLOAD_FOLDER), exist_ok=True)
    app.run(debug=True)