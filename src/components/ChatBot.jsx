import { useState, useEffect, useRef } from "react";
import { getBotReply } from "../utils/chatLogic";
import { MdAutoAwesome } from "react-icons/md";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Show popup after 3 sec
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    const botMsg = { role: "assistant", content: getBotReply(input) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Popup bubble */}
      {showPopup && !open && (
        <div
          className="
            fixed bottom-32 left-1/2 -translate-x-1/2
            bg-white text-black text-sm px-4 py-2 
            rounded-xl shadow-xl animate-fade-in 
            flex items-center gap-3
          "
        >
          <span>Hi! Ask me anything about Pritam</span>

          <button
            onClick={() => setShowPopup(false)}
            className="text-gray-600 hover:text-black text-xl leading-none"
          >
            ×
          </button>
        </div>
      )}

      {/* Chat button */}
      <button
        onClick={() => {
          setOpen(!open);
          setShowPopup(false);
        }}
        className="
          fixed bottom-6 left-1/2 -translate-x-1/2 
          p-4 rounded-full bg-blue-600 text-white 
          shadow-lg hover:scale-110 transition
        "
      >
        <MdAutoAwesome size={50} />
      </button>

      {/* Chat Window */}
      {open && (
        <div
  className="
    fixed bottom-24 left-1/2 -translate-x-1/2
    w-96 h-[480px]
    p-3 flex flex-col
    animate-fade-in
    rounded-2xl
    shadow-xl
  "
  style={{
    background: "rgba(7, 3, 3, 0.37)",
    borderRadius: "16px",
    
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
    backdropFilter: "blur(11.6px)",
    WebkitBackdropFilter: "blur(11.6px)",
    border: "1px solid rgba(255, 255, 255, 0.49)",
  }}
>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                } animate-slide-in`}
              >
                <div
                  className={`px-3 py-2 rounded-xl max-w-[80%] ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white/20 text-white"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Autoscroll anchor */}
            <div ref={messagesEndRef}></div>
          </div>

          {/* Input */}
          <div className="flex border-t border-white/30 pt-2">
            <input
              className="flex-1 p-2 bg-transparent outline-none text-white placeholder-white/60"
              placeholder="Ask about Pritam..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="px-4 bg-blue-600 text-white rounded-xl"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
