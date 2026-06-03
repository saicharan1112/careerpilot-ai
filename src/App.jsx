import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    let aiResponse = "";

    if (message.toLowerCase().includes("python")) {
      aiResponse =
        "Start with Python Basics → Functions → OOP → Projects";
    } else if (message.toLowerCase().includes("web")) {
      aiResponse =
        "Learn HTML → CSS → JavaScript → React → Node.js";
    } else if (message.toLowerCase().includes("ai")) {
      aiResponse =
        "Learn Python → Machine Learning → Deep Learning → LLMs";
    } else {
      aiResponse =
        "I can help with Python, Web Development, AI, and Careers.";
    }

    setMessages([
      ...messages,
      `👤 ${message}`,
      `🤖 ${aiResponse}`,
    ]);

    setMessage("");
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>🚀 CareerPilot AI</h1>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          height: "400px",
          overflowY: "auto",
          padding: "15px",
          marginBottom: "10px",
        }}
      >
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>

      <input
        type="text"
        placeholder="Ask me anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
        style={{
          width: "75%",
          padding: "10px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default App;