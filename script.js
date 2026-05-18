const sendButton = document.getElementById("send-button");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

sendButton.addEventListener("click", () => {

    const message = userInput.value.trim();

    if(message === "") return;

    // User Message
    const userMessage = document.createElement("div");

    userMessage.classList.add("message", "user-message");

    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    // Bot Reply
    const botMessage = document.createElement("div");

    botMessage.classList.add("message", "bot-message");

    let reply = "I am QueryQuest Bot!";

    if(message.toLowerCase().includes("hello")) {
        reply = "Hello! How can I help you?";
    }

    else if(message.toLowerCase().includes("python")) {
        reply = "Python is a programming language.";
    }

    else if(message.toLowerCase().includes("ai")) {
        reply = "AI stands for Artificial Intelligence.";
    }

    botMessage.textContent = reply;

    chatBox.appendChild(botMessage);

    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

});