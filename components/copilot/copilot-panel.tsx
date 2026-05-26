"use client";

import { useState } from "react";

export default function CopilotPanel({
  resume,
}: {
  resume?: string;
}) {
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");
    setLoading(true);

    const res = await fetch(
      "/api/copilot",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          message: input,
          resume,
        }),
      }
    );

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          data.response ||
          "No response",
      },
    ]);

    setLoading(false);
  }

  return (
    <div className="border border-zinc-900 bg-zinc-950 rounded-3xl p-6 flex flex-col h-[600px]">

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="font-semibold">
          Orion Copilot
        </h2>
        <p className="text-xs text-zinc-500">
          AI Career Assistant
        </p>
      </div>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`text-sm p-3 rounded-xl max-w-[80%] ${
              msg.role === "user"
                ? "ml-auto bg-white text-black"
                : "bg-zinc-900 text-zinc-200"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="text-xs text-zinc-500">
            Thinking...
          </div>
        )}

      </div>

      {/* INPUT */}
      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Ask about your career..."
          className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-2 text-sm"
        />

        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-white text-black rounded-xl text-sm"
        >
          Send
        </button>
      </div>

    </div>
  );
}
