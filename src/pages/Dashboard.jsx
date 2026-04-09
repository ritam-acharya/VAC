
import { useMemo, useRef, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import MessageContent from "../components/MessageContent";
import { apiUrl } from "../config/api";

export default function Dashboard() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! Ask me anything about a topic you are learning and I will explain it in a structured way."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const messageEndRef = useRef(null);

  const ask = async () => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const { data } = await axios.post(
        apiUrl("/api/ai/ask"),
        { question: trimmed },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response || "No response returned." }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: err.response?.data?.message || "I could not generate a response right now."
        }
      ]);
    } finally {
      setLoading(false);
      window.requestAnimationFrame(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask();
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-8.25rem)] min-h-[32rem] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-app bg-card shadow-2xl sm:min-h-[38rem] sm:rounded-3xl">
      <header className="border-b border-app px-4 py-4 sm:px-5">
        <h1 className="text-lg font-semibold text-app">Learning Chat</h1>
        <p className="text-sm text-muted">Ask questions and get instant AI explanations.</p>
      </header>

      <section className="scrollbar-hide flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5">
        {!hasMessages && (
          <p className="text-center text-sm text-muted">Start the conversation by typing below.</p>
        )}

        <div className="space-y-4">
          {messages.map((message, idx) => (
            <div
              key={`${message.role}-${idx}`}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow sm:max-w-[85%] ${
                  message.role === "user"
                    ? "bg-accent text-accent-contrast"
                    : "border border-app bg-surface text-app"
                }`}
              >
                {message.role === "assistant" ? (
                  <MessageContent content={message.content} />
                ) : (
                  <div className="whitespace-pre-wrap">{message.content}</div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-app bg-surface px-4 py-3 text-sm text-muted shadow">
                Thinking...
              </div>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>
      </section>

      <footer className="sticky bottom-0 z-10 shrink-0 border-t border-app bg-nav px-3 py-3 sm:px-6">
        <div className="mx-auto flex w-full flex-col items-stretch gap-2 sm:flex-row sm:items-end">
          <textarea
            className="scrollbar-hide max-h-36 min-h-[48px] w-full flex-1 resize-none overflow-y-auto rounded-2xl border border-app bg-input px-4 py-3 text-sm text-app placeholder:text-xs outline-none ring-accent transition focus:ring-2 sm:min-h-[52px] sm:text-base sm:placeholder:text-sm"
            rows="1"
            placeholder="Type your prompt and press Enter..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={ask}
            disabled={!question.trim() || loading}
            className="h-[48px] rounded-2xl bg-accent px-5 font-medium text-accent-contrast transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[52px]"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}
