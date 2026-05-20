const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatHistory = document.getElementById('chat-history');
const historyList = document.getElementById('history-list');
const newChatBtn = document.getElementById('new-chat-btn');

// Mobile and Settings Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('sidebar');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const modelSelect = document.getElementById('model-select');
const currentModelDisplay = document.getElementById('current-model-display');

// --- Session Management ---
let sessions = JSON.parse(localStorage.getItem('ai_eleven_sessions')) || [];
let currentSessionId = null;
let selectedModel = localStorage.getItem('ai_eleven_model') || 'llama3';

function init() {
    // Set initial model
    modelSelect.value = selectedModel;
    currentModelDisplay.textContent = `Model: ${selectedModel}`;
    
    if (sessions.length === 0) {
        createNewSession();
    } else {
        // Load the most recent session
        loadSession(sessions[0].id);
    }
}

function createNewSession() {
    const newSession = {
        id: Date.now().toString(),
        title: "New Chat",
        messages: []
    };
    sessions.unshift(newSession);
    currentSessionId = newSession.id;
    saveSessions();
    renderSidebar();
    
    // Clear UI and add default greeting
    chatHistory.innerHTML = '';
    // Initial greeting is just UI, doesn't need to be in history array
    renderAiMessage("Hello! I'm Ai Eleven. Let's chat!", Date.now());
}

function loadSession(id) {
    currentSessionId = id;
    const session = sessions.find(s => s.id === id);
    if (!session) return;
    
    chatHistory.innerHTML = '';
    
    // Default greeting if empty
    if (session.messages.length === 0) {
        renderAiMessage("Hello! I'm Ai Eleven. Let's chat!", Date.now());
    } else {
        session.messages.forEach(msg => {
            if (msg.role === 'user') {
                renderUserMessage(msg.content, msg.timestamp);
            } else {
                renderAiMessage(msg.content, msg.timestamp);
            }
        });
    }
    renderSidebar();
    
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

function saveSessions() {
    localStorage.setItem('ai_eleven_sessions', JSON.stringify(sessions));
}

function addMessageToCurrentSession(role, content, timestamp) {
    const session = sessions.find(s => s.id === currentSessionId);
    if (!session) return;
    
    session.messages.push({ role, content, timestamp });
    
    // Auto-generate title from first user message
    if (session.messages.length === 1 && role === 'user') {
        session.title = content.length > 25 ? content.substring(0, 25) + '...' : content;
    } else if (session.messages.length === 2 && session.title === "New Chat" && role === 'user') {
        session.title = content.length > 25 ? content.substring(0, 25) + '...' : content;
    }
    
    saveSessions();
    renderSidebar();
}

function renderSidebar() {
    historyList.innerHTML = '';
    sessions.forEach(session => {
        const li = document.createElement('li');
        li.className = `history-item ${session.id === currentSessionId ? 'active' : ''}`;
        
        li.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            ${escapeHTML(session.title)}
        `;
        
        li.onclick = () => loadSession(session.id);
        historyList.appendChild(li);
    });
}

// --- Event Listeners ---
newChatBtn.addEventListener('click', () => {
    const currentSession = sessions.find(s => s.id === currentSessionId);
    if (currentSession && currentSession.messages.length > 0) {
        createNewSession();
    }
});

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const text = userInput.value.trim();
    if (!text) return;

    const timestamp = Date.now();
    
    // 1. Add user message to UI and Storage
    renderUserMessage(text, timestamp);
    addMessageToCurrentSession('user', text, timestamp);
    userInput.value = '';

    // 2. Add thinking indicator
    const typingId = showTyping();
    const session = sessions.find(s => s.id === currentSessionId);

    try {
        // 3. Send message history to Python backend
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                messages: session.messages,
                model: selectedModel 
            })
        });

        if (!response.ok) throw new Error("Network response was not ok");

        // 4. Handle Streaming Response
        removeTyping(typingId);
        
        // Create an empty bubble for the AI response
        const aiMessageId = 'ai-msg-' + Date.now();
        const aiBubble = createAiBubble(aiMessageId);
        
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullResponse = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            fullResponse += chunk;
            
            // Render markdown progressively
            aiBubble.innerHTML = marked.parse(fullResponse);
            scrollToBottom();
        }
        
        // Add timestamp after stream finishes
        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = formatTime(Date.now());
        document.getElementById(aiMessageId).appendChild(timeDiv);

        // 5. Save final response to storage
        addMessageToCurrentSession('ai', fullResponse, Date.now());

    } catch (error) {
        removeTyping(typingId);
        renderAiMessage("Connection error! Make sure Flask and Ollama are running.", Date.now());
        console.error(error);
    }
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Settings Modal
settingsBtn.addEventListener('click', () => {
    settingsModal.style.display = 'flex';
});
closeSettings.addEventListener('click', () => {
    settingsModal.style.display = 'none';
});
window.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        settingsModal.style.display = 'none';
    }
});
modelSelect.addEventListener('change', (e) => {
    selectedModel = e.target.value;
    localStorage.setItem('ai_eleven_model', selectedModel);
    currentModelDisplay.textContent = `Model: ${selectedModel}`;
});

// --- UI Rendering ---
function renderUserMessage(text, timestamp) {
    const div = document.createElement('div');
    div.className = 'message user-message';
    div.innerHTML = `
        <div class="message-content">
            <div class="bubble">${escapeHTML(text)}</div>
            <div class="message-time">${formatTime(timestamp)}</div>
        </div>
        <div class="avatar user-avatar">👤</div>
    `;
    chatHistory.appendChild(div);
    scrollToBottom();
}

function renderAiMessage(text, timestamp) {
    const div = document.createElement('div');
    div.className = 'message ai-message';
    div.innerHTML = `
        <div class="avatar ai-avatar">🤖</div>
        <div class="message-content">
            <div class="bubble">${marked.parse(text)}</div>
            <div class="message-time">${formatTime(timestamp)}</div>
        </div>
    `;
    chatHistory.appendChild(div);
    scrollToBottom();
}

function createAiBubble(id) {
    const div = document.createElement('div');
    div.className = 'message ai-message';
    div.id = id;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    contentDiv.appendChild(bubble);
    
    div.innerHTML = `<div class="avatar ai-avatar">🤖</div>`;
    div.appendChild(contentDiv);
    
    chatHistory.appendChild(div);
    scrollToBottom();
    return bubble;
}

function showTyping() {
    const id = 'typing-' + Date.now();
    const div = document.createElement('div');
    div.className = 'message ai-message';
    div.id = id;
    div.innerHTML = `
        <div class="avatar ai-avatar">🤖</div>
        <div class="message-content">
            <div class="bubble typing-indicator">
                <span style="margin-right: 8px; font-size: 0.9em; opacity: 0.8;">Ai Eleven is thinking</span>
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        </div>
    `;
    chatHistory.appendChild(div);
    scrollToBottom();
    return id;
}

function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function scrollToBottom() {
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function formatTime(timestamp) {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag])
    );
}

// Ensure markdown code blocks are styled nicely via CSS
marked.setOptions({
    breaks: true,
    gfm: true
});

// Start app
init();
