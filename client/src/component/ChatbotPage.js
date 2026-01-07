import React, { useState } from "react";
import axios from "axios";
// import "./ChatbotPage.css"; // Optional: Add some CSS for styling

const ChatbotPage = () => {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (userInput.trim()) {
      // Add the user's message to the chat window
      const newMessages = [...messages, { sender: "user", text: userInput }];
      setMessages(newMessages);
      setUserInput(""); // Clear input field
      setLoading(true); // Show loading state

      try {
        // Call the backend API to get the AI's response
        const response = await axios.post("http://localhost:5000/api/chat", {
          message: userInput,
        });

        // Add AI's response to the chat window
        setMessages([
          ...newMessages,
          { sender: "ai", text: response.data.reply || "No response from AI." },
        ]);
      } catch (error) {
        console.error("Error with the chatbot API:", error);
        setMessages([
          ...newMessages,
          { sender: "ai", text: "Oops! Something went wrong. Please try again." },
        ]);
      } finally {
        setLoading(false); // Hide loading state
      }
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "user" ? "user" : "ai"}`}
          >
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <div className="input-section">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Type your message..."
          disabled={loading}
        />
        <button onClick={handleSendMessage} disabled={loading || !userInput.trim()}>
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default ChatbotPage;
