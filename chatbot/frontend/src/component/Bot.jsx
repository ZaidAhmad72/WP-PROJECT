import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaUserCircle, FaSun, FaMoon } from "react-icons/fa";

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Bot() {
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("chat_history")) || [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  // apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // persist chat
  useEffect(() => {
    localStorage.setItem("chat_history", JSON.stringify(messages));
    // auto scroll when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // subtle top/bottom shadow while scrolling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      el.dataset.scrolled = el.scrollTop > 8 ? "true" : "false";
    };
    el.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const sendToServer = async (text) => {
    // stubbed: hit your backend
    const res = await axios.post("http://localhost:4002/bot/v1/message", { text });
    return res.data;
  };

  const addMessage = (text, sender) => {
    setMessages((prev) => [...prev, { text, sender, time: formatTime() }]);
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    addMessage(userText, "user");
    setInput("");
    setLoading(true);

    try {
      const res = await sendToServer(userText);
      // expecting { userMessage, botMessage } as before
      const botText = res?.botMessage ?? "Sorry, I couldn't process that.";
      setMessages((prev) => [...prev, { text: botText, sender: "bot", time: formatTime() }]);
    } catch (err) {
      console.error("Error sending message:", err);
      setMessages((prev) => [
        ...prev,
        { text: "Network error — please try again.", sender: "bot", time: formatTime() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Enter = send, Shift+Enter = newline
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-[#0b0b0b] text-slate-900 dark:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full border-b border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-[#0b0b0b]/60 backdrop-blur z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-br from-green-500 to-emerald-600 w-10 h-10 flex items-center justify-center shadow">
              <FaUserCircle className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Chatbot</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 -mt-0.5">Ask anything — instant answers</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>
          </div>
        </div>
      </header>

      {/* Chat container */}
      <main className="flex-1 pt-24 pb-32">
        <div className="max-w-4xl mx-auto px-4">
          <div
            ref={containerRef}
            className="relative bg-white dark:bg-[#07121a] border border-gray-100 dark:border-gray-800 rounded-2xl h-[70vh] overflow-auto px-4 py-6 shadow-xl transition"
          >
            {/* top shadow indicator */}
            <div
              className="pointer-events-none absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-black/12 to-transparent dark:from-black/30 opacity-0"
              style={{ opacity: 0 }}
            />

            <div className="flex flex-col space-y-3">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 mt-12">
                  <p className="text-xl">👋 Hello — I'm your Chatbot</p>
                  <p className="mt-2 text-sm">Try asking about programming, interview tips, or simple math.</p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-end gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {/* avatar for bot */}
                    {msg.sender === "bot" && (
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm text-gray-700 dark:text-gray-200 shrink-0">
                        B
                      </div>
                    )}

                    <div className={`max-w-[78%]`}>
                      <div
                        className={`px-4 py-2 rounded-2xl break-words shadow-sm ${
                          msg.sender === "user"
                            ? "bg-gradient-to-br from-green-500 to-green-600 text-white rounded-br-md"
                            : "bg-gray-100 dark:bg-[#06202a] text-gray-900 dark:text-gray-100 rounded-bl-md border border-gray-200 dark:border-gray-800"
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                      </div>
                      <div className="text-xs text-gray-400 dark:text-gray-500 mt-1 text-right">
                        {msg.time}
                      </div>
                    </div>

                    {/* avatar for user */}
                    {msg.sender === "user" && (
                      <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white shrink-0">
                        Y
                      </div>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <div className="flex items-center gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm text-gray-700 dark:text-gray-200">
                    B
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-gray-100 dark:bg-[#06202a] text-gray-900 dark:text-gray-100">
                    <TypingDots />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>
      </main>

      {/* Input fixed footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/60 dark:bg-[#07121a]/60 backdrop-blur border-t border-gray-200 dark:border-gray-800 py-4 z-30">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 bg-white dark:bg-[#04171d] border border-gray-100 dark:border-gray-800 rounded-full px-3 py-2 shadow-lg">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message — Enter to send, Shift+Enter for newline"
              className="flex-1 resize-none bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 px-2 py-1"
            />

            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="ml-1 bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-white px-4 py-2 rounded-full transition"
            >
              Send
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// small typing indicator
function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-2 h-2 rounded-full bg-gray-500 dark:bg-gray-300 animate-bounceAnimation inline-block" />
      <span className="w-2 h-2 rounded-full bg-gray-500 dark:bg-gray-300 animate-bounceAnimation200 inline-block" />
      <span className="w-2 h-2 rounded-full bg-gray-500 dark:bg-gray-300 animate-bounceAnimation300 inline-block" />
    </div>
  );
}
