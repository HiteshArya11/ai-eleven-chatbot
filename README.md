# Ai Eleven Chatbot

![Ai Eleven Banner](https://via.placeholder.com/1200x400/070f07/39ff14?text=Ai+Eleven+Chatbot)

Ai Eleven is a premium, locally-hosted AI assistant powered by **Llama 3** (via Ollama). It features a cyberpunk-inspired dark theme, local storage memory, markdown support, and real-time response streaming for a ChatGPT-like experience.

## ✨ Features

- **Local AI Execution**: Runs completely on your hardware using Ollama. No APIs, no subscriptions.
- **Conversation Memory**: Remembers past context natively using the `/api/chat` endpoint.
- **Persistent History**: Saves all your chats in browser `localStorage`. Refresh all you want; your chats stay safe.
- **Real-Time Streaming**: AI responses type out progressively just like ChatGPT or Claude.
- **Cyberpunk UI**: A stunning dark neon-green interface with custom animations.
- **Markdown Support**: Renders bold text, lists, and code blocks beautifully with `marked.js`.
- **Mobile Responsive**: Fully usable on mobile devices with a sleek sliding hamburger menu.
- **Model Selector**: Switch between different models (Llama 3, Mistral, Phi-3, Gemma) on the fly via the settings menu!

## 🚀 Setup Guide

### Prerequisites
1. **Python 3.8+** installed and added to PATH.
2. **Ollama** installed ([Download here](https://ollama.com/)).

### Installation
1. Clone this repository or download the folder.
2. Open your terminal in the project directory.
3. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Mac/Linux
   source venv/bin/activate
   ```
4. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Ensure you have the `llama3` model downloaded in Ollama:
   ```bash
   ollama pull llama3
   ```

### Running the App
1. Start Ollama in the background (or run `ollama serve`).
2. Start the Flask application:
   ```bash
   python app.py
   ```
3. Open your browser and navigate to: [http://127.0.0.1:5000](http://127.0.0.1:5000)

## 🛠 Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, `marked.js`
- **Backend**: Python, Flask, Requests
- **LLM Engine**: Ollama (Llama 3 by default)

## 📸 Screenshots
*(Add screenshots of your UI here!)*

---
*Built from the AI Yatra tutorial.*
