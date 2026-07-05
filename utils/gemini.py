import google.generativeai as genai

from config import GEMINI_API_KEY
from config import MODEL_NAME


genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel(MODEL_NAME)


def get_response(prompt):

    response = model.generate_content(prompt)

    return response.text