# app/chatbot.py

import os
import json
import io
import re
from PIL import Image
from werkzeug.datastructures import FileStorage
import google.generativeai as genai
from dotenv import load_dotenv
load_dotenv()

# --- Configuration ---
AI_MODEL_NAME = "gemini-2.0-flash"  # or gemini-1.5-flash if 2.0 not available
JSON_FILE = "disease_knowledge.json"

# --- Setup API key ---
def configure_gemini():
    """Configure Gemini with API key from environment variable or .env file."""
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY is missing! Please set it in your environment or .env file.")
    genai.configure(api_key=api_key)

# --- Load disease names ---
def load_disease_names(json_file_path=JSON_FILE):
    """Load official plant disease names from the JSON file."""
    try:
        current_dir = os.path.dirname(os.path.abspath(__file__))
        full_path = os.path.join(current_dir, json_file_path)

        if not os.path.exists(full_path):
            raise FileNotFoundError(f"Disease knowledge file not found: {full_path}")

        with open(full_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return list(data.keys())

    except Exception as e:
        print(f"⚠️ ERROR loading disease names: {e}")
        return ["LOAD_ERROR_JSON_FILE", "CHECK_JSON_FILE", "DATA_NOT_FOUND"]


def parse_markdown_report(ai_text: str):
    """
    Parse the expected Markdown format into a dict.
    Expected headings:
      ## DIAGNOSIS: [exact name]
      ## KEY SYMPTOMS:
      ## CAUSE:
      ## RECOMMENDED ACTION:
      ## LONG-TERM PREVENTION:
      ## SEVERITY: ...
    Returns a dict with keys: diagnosis, key_symptoms, cause, recommended_action,
    long_term_prevention, severity (values as strings).
    """
    # normalize newlines
    text = ai_text.replace('\r\n', '\n') if isinstance(ai_text, str) else ''
    result = {
        "diagnosis": None,
        "key_symptoms": "",
        "cause": "",
        "recommended_action": "",
        "long_term_prevention": "",
        "severity": ""
    }

    # DIAGNOSIS: after heading
    m = re.search(r'##\s*DIAGNOSIS\s*:\s*(.+)', text, re.IGNORECASE)
    if m:
        result["diagnosis"] = m.group(1).strip()

    def extract_section(name):
        # extract content between "## NAME" and the next "##" heading
        pattern = rf'##\s*{re.escape(name)}\s*:\s*(.*?)\n(?=##\s*[A-Z _]+:|\Z)'
        m = re.search(pattern, text, re.IGNORECASE | re.DOTALL)
        if m:
            return m.group(1).strip()
        return ""

    result["key_symptoms"] = extract_section("KEY SYMPTOMS")
    result["cause"] = extract_section("CAUSE")
    result["recommended_action"] = extract_section("RECOMMENDED ACTION")
    result["long_term_prevention"] = extract_section("LONG-TERM PREVENTION")
    # severity may be inline header "## SEVERITY: Severe"
    m2 = re.search(r'##\s*SEVERITY\s*:\s*([A-Za-z \/]+)', text, re.IGNORECASE)
    if m2:
        result["severity"] = m2.group(1).strip()

    return result


def validate_diagnosis(diagnosis: str, allowed_list: list):
    """
    Check if diagnosis exactly matches one of the allowed disease names.
    Returns True if match, else False.
    """
    if not diagnosis:
        return False
    return diagnosis in allowed_list

# --- Analyze image and generate AI report ---
def analyze_file_and_generate(file: FileStorage):
    """Analyze uploaded image and generate disease diagnosis report using Gemini."""
    try:
        configure_gemini()
    except Exception as e:
        return "Error", 0, f"Gemini Configuration Error. Details: {e}"

    # Read image data
    try:
        file_bytes = file.read()
        img = Image.open(io.BytesIO(file_bytes))
    except Exception as e:
        return "Error", 0, f"Image Processing Error: Invalid or unreadable image. Details: {e}"

    # Load allowed disease names
    disease_names = load_disease_names()
    disease_list = ", ".join(disease_names)

    # --- Prompt Construction ---
    system_instruction = (
        "You are an expert plant pathologist AI. Analyze the given leaf image carefully. "
        "Your diagnosis name in the 'DIAGNOSIS' field must exactly match one of the following: "
        f"[{disease_list}].\n"
        "Follow this Markdown format strictly:\n\n"
        "## DIAGNOSIS: [exact name]\n"
        "## KEY SYMPTOMS:\n"
        "## CAUSE:\n"
        "## RECOMMENDED ACTION:\n"
        "## LONG-TERM PREVENTION:\n"
        "## SEVERITY: Minor / Moderate / Severe / Healthy"
    )

    prompt = "Analyze this plant leaf image and generate the report in Markdown as instructed."

    # --- Gemini Model Call ---
    try:
        model = genai.GenerativeModel(
            model_name=AI_MODEL_NAME,
            system_instruction=system_instruction
        )
        response = model.generate_content([prompt, img])
        ai_text = response.text

        # Parse model output and validate DIAGNOSIS
        parsed = parse_markdown_report(ai_text)
        diagnosis = parsed.get("diagnosis")
        disease_names = load_disease_names()

        if validate_diagnosis(diagnosis, disease_names):
            # Return structured parsed result
            return diagnosis, 1.0, parsed
        else:
            # Fallback: ask model to strictly return compact JSON or return Unknown
            try:
                fallback_prompt = (
                    "You must ONLY return a compact JSON object with keys: "
                    '"diagnosis", "key_symptoms", "cause", "recommended_action", "long_term_prevention", "severity".'
                    ' The "diagnosis" value MUST be exactly one of the disease names in the list OR "Unknown". '
                    'If you are not confident, set diagnosis to "Unknown". Do NOT include any additional text.'
                )
                fallback_model = genai.GenerativeModel(
                    model_name=AI_MODEL_NAME,
                    system_instruction=system_instruction
                )
                fb_response = fallback_model.generate_content([fallback_prompt, img])
                fb_text = fb_response.text.strip()
                # Try to parse JSON if model obeyed
                try:
                    parsed_json = json.loads(fb_text)
                    diag = parsed_json.get("diagnosis")
                    if validate_diagnosis(diag, disease_names) or diag == "Unknown":
                        return diag, parsed_json.get("confidence", 0), parsed_json
                except Exception:
                    # fallback failed - return Unknown with original parsed content for operator review
                    return "Unknown", 0.0, parsed
            except Exception as e:
                return "Error", 0, f"Fallback Gemini call failed: {e}"

    except Exception as e:
        return "Error", 0, f"Gemini API Call Failed: {e}"

# --- File validation ---
def allowed_file(filename):
    """Validate allowed file extensions."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in {"png", "jpg", "jpeg"}
