function sendMessage() {
    const inputField = document.getElementById("userInput");
    const text = inputField.value.trim();
    if (text === "") return;

    addMessage(text, "user-msg");
    inputField.value = "";

    // Handled synchronously so browser doesn't block audio
    handleUserMessage(text.toLowerCase());
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function handleUserMessage(msg) {
    // Target the response specifically for when the user asks "how are you"
    if (msg.includes("how are you")) {
        addMessage("Playing audio response...", "bot-msg");
        const audio = document.getElementById("botAudio");
        
        // Play logic
        audio.play().catch(function(error) {
            console.error("Audio playback failed:", error);
            addMessage("Audio playback was blocked by the browser.", "bot-msg");
        });
    } else {
        addMessage("I am a simple bot. Try asking 'how are you'.", "bot-msg");
    }
}

function addMessage(text, className) {
    const chatbox = document.getElementById("chatbox");
    const msgDiv = document.createElement("div");
    msgDiv.className = "message " + className;
    msgDiv.innerText = text;
    chatbox.appendChild(msgDiv);
    chatbox.scrollTop = chatbox.scrollHeight; // Scroll to bottom
}
