from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os

# Load .env
load_dotenv()

# API Key
api_key = os.getenv("GROQ_API_KEY")

# Groq Client
client = Groq(api_key=api_key)

# Flask App
app = Flask(__name__)

# Home Route
@app.route("/")
def home():
    return render_template("index.html")

# Chat Route
@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json["message"]

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": user_message
            }
        ]
    )

    bot_reply = response.choices[0].message.content

    return jsonify({
        "response": bot_reply
    })

# Run App
if __name__ == "__main__":
    app.run(debug=True)