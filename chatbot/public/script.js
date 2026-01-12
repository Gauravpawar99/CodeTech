const socket = io("http://localhost:3000"); 
const messageList = document.getElementById('messages');
const messageInput = document.getElementById('message');
const nameInput = document.getElementById('username');

function sendMessage() {
  const name = nameInput.value.trim() || "Anonymous";
  const text = messageInput.value.trim();

  if (text !== "") {
    const data = { name, text };
    socket.emit('chat message', data);
    
    // Add locally to the UI immediately for a snappy feel
    appendMessage(data, true);
    messageInput.value = "";
  }
}

// Support "Enter" key to send
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

socket.on('chat message', (data) => {
  // Only append if it's from someone else
  if (data.name !== nameInput.value) {
    appendMessage(data, false);
  }
});

function appendMessage(data, isMe) {
  const li = document.createElement('li');
  li.classList.add('message-item');
  if (isMe) li.classList.add('my-message');
  
  li.innerHTML = `<strong>${data.name}:</strong> ${data.text}`;
  messageList.appendChild(li);
  
  // Auto-scroll to bottom
  messageList.scrollTop = messageList.scrollHeight;
}