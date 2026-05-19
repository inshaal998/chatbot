async function sendMessage() {

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if(message === "") return;

    // User Message
    const userDiv = document.createElement("div");
    userDiv.classList.add("message", "user");
    userDiv.innerText = message;

    chatBox.appendChild(userDiv);

    input.value = "";

    // Bot Loading
    const botDiv = document.createElement("div");
    botDiv.classList.add("message", "bot");
    botDiv.innerText = "Typing...";

    chatBox.appendChild(botDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Send Request
    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    botDiv.innerText = data.response;

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Enter Key Support
document.getElementById("user-input")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        sendMessage();
    }

});