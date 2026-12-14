const status = document.getElementById("status");
const connectButton = document.getElementById("connect");
const form = document.getElementById("form");
const input = document.getElementById("message");
const sendButton = document.getElementById("send");
const messages = document.getElementById("messages");
let socket;

function connect() {
  connectButton.disabled = true;
  status.textContent = "Connecting…";
  socket = new WebSocket("ws://127.0.0.1:8080/ws");
  socket.addEventListener("open", () => {
    status.textContent = "Connected";
    input.disabled = false;
    sendButton.disabled = false;
  });
  socket.addEventListener("message", (event) => {
    const item = document.createElement("li");
    item.textContent = `Server: ${event.data}`;
    messages.appendChild(item);
  });
  socket.addEventListener("close", () => {
    status.textContent = "Disconnected. Start the back end and reconnect.";
    input.disabled = true;
    sendButton.disabled = true;
    connectButton.disabled = false;
  });
  socket.addEventListener("error", () => {
    status.textContent = "Connection error.";
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (socket.readyState !== WebSocket.OPEN || !input.value) return;
  socket.send(input.value);
  input.value = "";
});
connectButton.addEventListener("click", connect);
connect();
