async function sendMessage() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");

  const question = input.value;

  if (!question) return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = question;
  chat.appendChild(userMsg);

  input.value = "";

  try {
    const res = await fetch(`http://127.0.0.1:8787/ask?q=${question}`);
    const data = await res.json();

    const aiMsg = document.createElement("div");
    aiMsg.className = "message ai";
    aiMsg.innerText = data.response;

    chat.appendChild(aiMsg);

    chat.scrollTop = chat.scrollHeight;

  } catch (err) {
    const errorMsg = document.createElement("div");
    errorMsg.className = "message ai";
    errorMsg.innerText = "Error getting response";
    chat.appendChild(errorMsg);
  }
}