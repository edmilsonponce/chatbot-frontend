const backendURL = "https://chatbot-backend-b482.onrender.com/api/chat"; // Substitua pelo URL do Render

function appendMessage(sender, text) {
    const box = document.getElementById("chat-box");
    const msg = document.createElement("div");
    msg.className = "message";
    msg.innerHTML = `<span class="${sender}">${sender}:</span> ${text}`;
    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById("user-input");
    const text = input.value.trim();
    if (!text) return;

    appendMessage("user", text);
    input.value = "";

    try {
        const res = await fetch(backendURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text })
        });

        const data = await res.json();

        if (data.error) {
            appendMessage("bot", "Erro: " + data.error);
            return;
        }

        appendMessage("bot", data.reply);
    } catch (err) {
        appendMessage("bot", "Erro ao conectar ao backend");
        console.error(err);
    }
}

