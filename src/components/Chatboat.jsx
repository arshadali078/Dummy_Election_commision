import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X } from "lucide-react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "👋 Hello! I am your election assistant. Ask me about voter ID, polling booth, or results.",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages([...messages, userMessage]);

    // Default reply
    let botReply = {
      text: "❓ Sorry, I don’t understand. Please ask about voter ID, elections, or polling booth.",
      sender: "bot",
    };

    // Chatbot logic
    if (input.toLowerCase().includes("voter id")) {
      botReply = {
        text: (
          <>
            🪪 You can check your Voter ID here 👉{" "}
            <Link to="/voter-registration" className="text-blue-600 underline">
              Voter Registration
            </Link>
          </>
        ),
        sender: "bot",
      };
    } else if (input.toLowerCase().includes("polling booth")) {
      botReply = {
        text: (
          <>
            🏫 Check your polling booth details here 👉{" "}
            <Link to="/about" className="text-blue-600 underline">
              About Section
            </Link>
          </>
        ),
        sender: "bot",
      };
    } else if (input.toLowerCase().includes("results")) {
      botReply = {
        text: (
          <>
            📊 Live results are available 👉{" "}
            <Link to="/results" className="text-blue-600 underline">
              Results Section
            </Link>
          </>
        ),
        sender: "bot",
      };
    } else if (input.toLowerCase().includes("candidates")) {
      botReply = {
        text: (
          <>
            🧑‍💼 Candidate details can be found 👉{" "}
            <Link to="/candidates" className="text-blue-600 underline">
              Candidates Page
            </Link>
          </>
        ),
        sender: "bot",
      };
    } else if (input.toLowerCase().includes("hello")) {
      botReply = { text: "👋 Hi there! How can I help you today?", sender: "bot" };
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, botReply]);
    }, 800);

    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="w-80 bg-white border border-gray-300 shadow-lg rounded-xl flex flex-col">
          {/* Header */}
          <div className="bg-blue-600 text-white p-3 rounded-t-xl font-bold flex justify-between items-center">
            <span>Election Chatbot</span>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-3 overflow-y-auto h-64">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`my-2 p-2 rounded-lg max-w-[75%] ${
                  msg.sender === "user"
                    ? "ml-auto bg-blue-100 text-right"
                    : "bg-gray-100 text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div className="flex border-t">
            <input
              type="text"
              className="flex-1 p-2 border-none outline-none"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-4 py-2 rounded-r-xl"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Chatbot;
