from flask import Flask, render_template, request, Response
import requests
import json

app = Flask(__name__)

# The endpoint for our local Ollama AI - changed to /api/chat for memory
OLLAMA_URL = "http://localhost:11434/api/chat"
SYSTEM_PROMPT = "You are Ai Eleven, a futuristic AI assistant. Be friendly, smart, and concise. Always introduce yourself as Ai Eleven."

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    frontend_messages = data.get("messages", [])
    model = data.get("model", "llama3")

    # Build the memory payload with the system prompt first
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT}
    ]
    
    for msg in frontend_messages:
        messages.append({
            "role": msg.get("role", "user"),
            "content": msg.get("content", "")
        })

    # Generator function for streaming response
    def generate():
        try:
            with requests.post(
                OLLAMA_URL,
                json={
                    "model": model,
                    "messages": messages,
                    "stream": True
                },
                stream=True
            ) as response:
                response.raise_for_status()
                for line in response.iter_lines():
                    if line:
                        chunk = json.loads(line.decode('utf-8'))
                        if "message" in chunk and "content" in chunk["message"]:
                            yield chunk["message"]["content"]
                        
        except Exception as e:
            print(f"Error connecting to Ollama: {e}")
            yield "Oops! Connection error. Make sure Ollama is running."

    # Return as a text stream
    return Response(generate(), mimetype='text/plain')

if __name__ == "__main__":
    app.run(debug=True)
