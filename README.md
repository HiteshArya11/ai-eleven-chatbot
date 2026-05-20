<div align="center">

# 🤖 Ai Eleven

### Futuristic Local AI Assistant powered by Ollama + Llama 3

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Poppins&size=24&duration=3000&color=39FF14&center=true&vCenter=true&width=700&lines=Cyberpunk+AI+Assistant;Runs+100%25+Locally;ChatGPT-Like+Experience;Streaming+Responses;Built+with+Flask+%2B+Ollama" />
</p>

<br>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-111111?style=for-the-badge)
![Llama3](https://img.shields.io/badge/Llama3-00ff88?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)

</div>

---

# ✨ Overview

**Ai Eleven** is a premium locally-hosted AI assistant designed for a smooth ChatGPT-style experience — powered entirely on your own hardware using **Ollama + Llama 3**.

It delivers fast, intelligent, and fully private AI conversations directly from your machine with a futuristic cyberpunk-inspired interface.

No subscriptions.  
No API costs.  
No cloud dependency.  

Your AI. Your machine. ⚡

---

# 🚀 Features

## 🧠 Smart Conversation Memory
Ai Eleven remembers previous conversations using Ollama's `/api/chat` endpoint for natural and context-aware discussions.

## ⚡ Real-Time Streaming
Responses stream live word-by-word just like ChatGPT and Claude.

## 💾 Persistent Chat Storage
Chats are automatically saved using browser `localStorage`.

## 🎨 Cyberpunk Interface
A futuristic neon-green dark UI with smooth animations and premium styling.

## 📱 Fully Responsive
Optimized for:
- Desktop
- Tablet
- Mobile devices

## 📝 Markdown Rendering
Supports:
- Code blocks
- Bold text
- Lists
- Inline formatting

via `marked.js`.

## 🔄 Multi-Model Support
Switch AI models instantly:
- Llama 3
- Mistral
- Gemma
- Phi-3

---

# 📸 Screenshots

<div align="center">

## 🖥 Desktop Interface

<img src="https://i.vgy.me/SSX4QK.png" width="100%" style="border-radius:10px;" alt="Ai Eleven Desktop UI"/>

<br><br>

## 🤖 Ai Models 

<img src="https://i.vgy.me/kCMmWN.png" width="100%" style="border-radius:10px;" alt="Ai Eleven Ai Models"/>

</div>

---
# 🛠 Tech Stack

| Category | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python, Flask |
| AI Engine | Ollama |
| Model | Llama 3 |
| Markdown | marked.js |
| Storage | Browser localStorage |

---

# 📂 Project Structure

```bash
ai-eleven-chatbot/
│
├── static/
│   ├── css/
│   ├── js/
│   ├── assets/
│   └── screenshots/
│
├── templates/
│   └── index.html
│
├── app.py
├── requirements.txt
├── README.md
└── .gitignore
```

---

# ⚙ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/HiteshArya11/ai-eleven-chatbot.git
cd ai-eleven-chatbot
```

---

## 2️⃣ Create Virtual Environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / Mac

```bash
python3 -m venv venv
source venv/bin/activate
```

---

## 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4️⃣ Install Ollama

Download Ollama:

https://ollama.com/

Pull the Llama 3 model:

```bash
ollama pull llama3
```

---

## 5️⃣ Start Ollama

```bash
ollama serve
```

---

## 6️⃣ Run Ai Eleven

```bash
python app.py
```

Open in browser:

```bash
http://127.0.0.1:5000
```

---

# 🌟 Future Plans

- 🔊 Voice assistant support
- 🎤 Speech-to-text
- 🌐 Internet search integration
- 📄 PDF & file upload analysis
- 🧠 Long-term memory system
- 🎨 Multiple UI themes
- 👤 User authentication
- ⚡ WebSocket streaming
- 🖼 AI image generation
- 📱 PWA install support

---

# 🧠 How It Works

Ai Eleven uses:

- **Flask** as the backend server
- **Ollama** for local AI model execution
- **Llama 3** as the primary language model
- **JavaScript Fetch API** for real-time communication
- **Markdown rendering** using `marked.js`

The frontend sends chat history to Flask, which communicates with Ollama through the `/api/chat` endpoint and streams responses back to the UI.

---

# 🔐 Privacy

Ai Eleven runs completely locally on your machine.

✅ No cloud APIs  
✅ No data collection  
✅ No subscriptions  
✅ No external tracking  

Your conversations stay on your hardware.

---

# 🤝 Contributing

Contributions, ideas, and suggestions are welcome.

1. Fork the repository
2. Create a new branch
3. Make changes
4. Submit a pull request

Let's build something awesome together 🚀

---

# 👨‍💻 Developer

## Hitesh Chourasia

Self-taught developer passionate about:

- Artificial Intelligence
- Full-stack development
- Cyberpunk UI design
- Future technologies
- Open-source projects

### 🌐 GitHub
https://github.com/HiteshArya11

---

# 📜 License

This project is licensed under the MIT License.

---

<div align="center">

## ⭐ Support The Project

If you like this project, consider giving it a star on GitHub ⭐

<br>

Built with ❤️ by Hitesh Chourasia

</div>
