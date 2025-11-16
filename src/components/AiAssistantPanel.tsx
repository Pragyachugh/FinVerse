"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function AiAssistantPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I’m your Finverse AI assistant. Ask me about your trades, options chain or market view (mock for now).",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/mock-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage.content }),
      });
      const data = await res.json();
      const aiMessage: Message = {
        role: "assistant",
        content: data.reply ?? "Sorry, I could not generate a reply.",
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Error talking to AI service. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-80">
      <h2 className="text-sm text-slate-300 mb-2">Finverse AI Assistant</h2>

      <div className="flex-1 overflow-y-auto space-y-2 text-sm mb-3 pr-1">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={
              "px-3 py-2 rounded-lg whitespace-pre-wrap " +
              (m.role === "user"
                ? "bg-emerald-500/10 border border-emerald-500/40 self-end ml-10"
                : "bg-slate-800 border border-slate-700 mr-10")
            }
          >
            <span className="block text-[10px] uppercase tracking-wide mb-1 text-slate-400">
              {m.role === "user" ? "You" : "Assistant"}
            </span>
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="text-xs text-slate-500">Thinking…</div>
        )}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sm"
          placeholder="Ask something like: What does today’s NIFTY move mean for my positions?"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-semibold px-3 py-1 rounded"
        >
          Send
        </button>
      </form>
    </div>
  );
}
