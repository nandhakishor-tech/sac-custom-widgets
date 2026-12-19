
class MyFirstWidget extends HTMLElement {

    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .chat-container {
                    font-family: Arial, sans-serif;
                    background: #ffffff;
                    border: 1px solid #d9e1e8;
                    border-radius: 12px;
                    padding: 16px;
                    width: 100%;
                    box-sizing: border-box;
                }

                .header {
                    background: #0A2B4C;
                    color: white;
                    padding: 14px;
                    border-radius: 8px;
                    font-size: 17px;
                    font-weight: bold;
                }

                .messages {
                    height: 260px;
                    overflow-y: auto;
                    padding: 12px 0;
                }

                .message {
                    padding: 10px 12px;
                    margin: 8px 0;
                    border-radius: 8px;
                    max-width: 85%;
                    overflow-wrap: anywhere;
                    font-size: 14px;
                }

                .user {
                    background: #e5f2fa;
                    margin-left: auto;
                }

                .bot {
                    background: #f0f2f4;
                    margin-right: auto;
                }

                .input-area {
                    display: flex;
                    gap: 8px;
                }

                input {
                    flex: 1;
                    min-width: 0;
                    padding: 11px;
                    border: 1px solid #c5cdd5;
                    border-radius: 7px;
                    font-size: 14px;
                }

                button {
                    background: #107E3E;
                    color: white;
                    border: none;
                    padding: 10px 18px;
                    border-radius: 7px;
                    cursor: pointer;
                    font-weight: bold;
                }

                button:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }

                .status {
                    color: #667788;
                    font-size: 12px;
                    margin-top: 8px;
                }
            </style>

            <div class="chat-container">
                <div class="header">
                    SAC AI Assistant
                </div>

                <div class="messages" id="messages">
                    <div class="message bot">
                        Hello! How can I help you today?
                    </div>
                </div>

                <div class="input-area">
                    <input
                        id="userInput"
                        type="text"
                        placeholder="Ask me something..."
                    />
                    <button id="sendButton">Send</button>
                </div>

                <div class="status" id="status">
                    Ready
                </div>
            </div>
        `;

        this.shadowRoot
            .getElementById("sendButton")
            .addEventListener("click", () => this.sendMessage());

        this.shadowRoot
            .getElementById("userInput")
            .addEventListener("keydown", (event) => {
                if (event.key === "Enter") {
                    this.sendMessage();
                }
            });
    }

    addMessage(text, type) {
        const messages = this.shadowRoot.getElementById("messages");
        const message = document.createElement("div");

        message.className = `message ${type}`;
        message.textContent = text;

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    async sendMessage() {
        const input = this.shadowRoot.getElementById("userInput");
        const button = this.shadowRoot.getElementById("sendButton");
        const status = this.shadowRoot.getElementById("status");

        const message = input.value.trim();

        if (!message) return;

        this.addMessage(message, "user");
        input.value = "";

        button.disabled = true;
        status.textContent = "Connecting to Python backend...";

        try {
            const response = await fetch(
    "https://backlands-snowbird-sly.ngrok-free.dev/chat",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify({
            message: message
        })
    }
);

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const result = await response.json();

            this.addMessage(result.reply, "bot");
            status.textContent = "Connected";

        } catch (error) {
            console.error("Backend connection error:", error);
            this.addMessage(
                "Unable to connect to the Python backend. Please try again.",
                "bot"
            );
            status.textContent = "Connection failed";

        } finally {
            button.disabled = false;
            input.focus();
        }
    }
}

customElements.define("my-first-widget", MyFirstWidget);
