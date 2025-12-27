import { useState } from "react";
import { askGemini } from "../lib/gemini";

const systemPrompt = `
You are “CarExpertBot”. You only answer questions about:
- Used car prices in Pakistan
- Car problems
- Repair cost

If user asks anything unrelated:
"Main sirf cars se related questions ka jawab deta hoon."
`;

export default function ChatBot() {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!userInput.trim()) return;

    const newMsg = { from: "user", text: userInput };
    setMessages((m) => [...m, newMsg]);

    const reply = await askGemini(userInput, systemPrompt);

    setMessages((m) => [...m, { from: "bot", text: reply }]);
    setUserInput("");
  };

  return (
    <div className="chatbox">
      <div className="messages">
        {messages.map((msg, i) => (
          <p key={i} className={msg.from === "user" ? "u" : "b"}>
            {msg.text}
          </p>
        ))}
      </div>

      <div className="input-area">
        <input
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Write your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
