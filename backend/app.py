from flask import Flask, request, jsonify
from flask_cors import CORS
from services.resume_parser import extract_text_from_pdf
from resume_analyzer import (
    analyze_resume,
    match_job_description,
    generate_suggestions
)
import os


app = Flask(__name__)

CORS(app)


UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return "AI Resume Screening API is Running 🚀"


@app.route("/upload", methods=["POST"])
def upload_resume():

    if "resume" not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400

    file = request.files["resume"]

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    text = extract_text_from_pdf(file_path)
    analysis = analyze_resume(text)

    return jsonify({
        "message": "Resume uploaded successfully",
        "text": text,
        "analysis": analysis
    })


@app.route("/match", methods=["POST"])
def match_resume():

    data = request.get_json()

    resume_text = data.get("resume_text", "")
    job_description = data.get("job_description", "")

    result = match_job_description(
        resume_text,
        job_description
    )

    suggestions = generate_suggestions(
        resume_text,
        0,
        result["match_percentage"],
        result["missing_skills"]
    )

    result["suggestions"] = suggestions

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)