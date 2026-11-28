"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Send, User } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "Best ML course?",
  "Tell me about Frank Kane",
  "Claude Code course",
  "How do I buy?",
];

export default function AiAgentWidget() {
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi! I'm Sundog's AI Agent. Ask me anything about Frank Kane's courses, skill tracks, or certifications!",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text:
            data.reply ||
            "Ask me about any Sundog Education course or certification!",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: "I'm ready to help! Try asking about Machine Learning, Claude Code, AWS, or Apache Spark.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window (Same layout as reference video, styled in website's Maroon + White theme) */}
      {open && (
        <div className="mb-3 w-[340px] sm:w-[370px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#8B1E24] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-amber-300 bg-white p-0.5 shrink-0">
                <img
                  src="/ai-robot.jpg"
                  alt="Sundog AI Agent"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xs font-extrabold tracking-wider uppercase">
                  Sundog&apos;s Agent
                </h3>
                <p className="text-[10px] text-white/80">
                  Ask about courses, AI tracks &amp; Frank Kane
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="h-72 overflow-y-auto bg-[#F8F9FA] p-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <img
                    src="/ai-robot.jpg"
                    alt="AI"
                    className="h-6 w-6 rounded-full border border-slate-200 bg-white object-cover shrink-0"
                  />
                )}
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "rounded-br-sm bg-[#8B1E24] text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === "user" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B1E24] text-white">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-2 justify-start">
                <img
                  src="/ai-robot.jpg"
                  alt="AI"
                  className="h-6 w-6 rounded-full border border-slate-200 bg-white object-cover shrink-0"
                />
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500 shadow-sm">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E24] animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E24] animate-bounce [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E24] animate-bounce [animation-delay:0.3s]" />
                  </span>
                </div>
              </div>
            )}

            {/* Quick Prompt Chips */}
            {messages.length <= 2 && !typing && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-full border border-rose-200 bg-white px-2.5 py-1 text-[10px] font-bold text-[#8B1E24] transition hover:bg-rose-50 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-[#8B1E24] focus:bg-white transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8B1E24] text-white shadow-sm transition hover:bg-[#70161b] disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Proactive Floating Greeting Tooltip (Matching video) */}
      {!open && showTooltip && (
        <div
          onClick={() => {
            setShowTooltip(false);
            setOpen(true);
          }}
          className="relative mb-3 mr-1 w-64 cursor-pointer rounded-2xl border border-rose-200 bg-white p-3.5 shadow-xl transition hover:-translate-y-0.5"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            aria-label="Dismiss tooltip"
            className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-start gap-2.5 pr-4">
            <img
              src="/ai-robot.jpg"
              alt="AI"
              className="h-8 w-8 rounded-full border border-amber-300 bg-rose-50 object-cover shrink-0"
            />
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-[#8B1E24] uppercase">
                Sundog&apos;s Agent
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                Click here to ask anything about our courses, AI tracks, or
                Frank Kane.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-rose-200 bg-white" />
        </div>
      )}

      {/* Floating Circular Robot Mascot Button */}
      <button
        onClick={() => {
          setShowTooltip(false);
          setOpen((prev) => !prev);
        }}
        aria-label="Open Sundog AI Agent"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#8B1E24] bg-white p-0.5 shadow-xl transition-transform duration-300 hover:scale-110 cursor-pointer"
      >
        <img
          src="/ai-robot.jpg"
          alt="Sundog AI Robot"
          className="h-full w-full rounded-full object-cover"
        />
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#8B1E24]" />
        </span>
      </button>
    </div>
  );
}
