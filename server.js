// подключаем библиотеки
const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const fs = require("fs");

//загрузка сообщений
let messages = [];

// если файл с историей существует — читаем его
if (fs.existsSync("messages.json")) {
  const data = fs.readFileSync("messages.json", "utf8");
  messages = JSON.parse(data);
}

// говорим Express, что папка public — статическая
app.use(express.static("public"));

// обработка WebSocket-подключений
io.on("connection", (socket) => {
  console.log("Пользователь подключился");

  socket.emit("chat history", messages);

  // получаем сообщение от клиента
  socket.on("chat message", (msg) => {
    messages.push(msg);

    // сохраняем в файл
    fs.writeFileSync(
      "messages.json",
      JSON.stringify(messages, null, 2)
    );

    io.emit("chat message", msg);
  });


  socket.on("disconnect", () => {
    console.log("Пользователь отключился");
  });
});

// запускаем сервер
const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
  console.log("Сервер запущен на порту " + PORT);
});
