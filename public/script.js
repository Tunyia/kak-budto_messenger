// подключаемся к серверу
const socket = io();

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

const nickname = prompt("Введите ваш никнейм:");

// отправка сообщения
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (input.value.trim() !== "") {
    const message = {
        name: nickname,
        text: input.value,
        time: new Date().toLocaleTimeString().slice(0, 5)
    };

    socket.emit("chat message", message);

    input.value = "";
  }
});

// 
socket.on("chat history", (history) => {
  history.forEach((msg) => {
    addMessage(msg);
  });
});

// получение сообщения
function addMessage(msg) {
  const li = document.createElement("li");
  li.classList.add("message");

  li.innerHTML = `
    <span class="time">[${msg.time}]</span>
    <span class="name">${msg.name}:</span>
    <span>${msg.text}</span>
  `;

  messages.appendChild(li);
}

// новое сообщение
socket.on("chat message", (msg) => {
  addMessage(msg);
});

