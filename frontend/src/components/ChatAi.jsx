import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";

import axiosClient from "../utils/axiosClient";

import { Send, Brain, Bot, User, Loader2 } from "lucide-react";

function ChatAi({ problem }) {
  const [messages, setMessages] = useState([
    {
      role: "model",
      parts: [
        {
          text: "Hi 👋 I’m your AI coding assistant. Ask me anything about this problem, optimization, approaches, or debugging.",
        },
      ],
    },
  ]);

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const messagesEndRef = useRef(null);

  // AUTO SCROLL

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // SUBMIT

  const onSubmit = async (data) => {
    const updatedMessages = [
      ...messages,
      {
        role: "user",
        parts: [
          {
            text: data.message,
          },
        ],
      },
    ];

    setMessages(updatedMessages);

    reset();

    setLoading(true);

    try {
      const response = await axiosClient.post("/ai/chat", {
        messages: updatedMessages,

        title: problem.title,

        description: problem.description,

        testCases: problem.visibleTestCases,

        startCode: problem.startCode,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [
            {
              text: response.data.message,
            },
          ],
        },
      ]);
    } catch (error) {
      console.error("API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [
            {
              text: "Something went wrong while generating AI response.",
            },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[71vh] max-h-[680px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B1120]">
      {/* HEADER */}

      <div className="h-[60px] px-5 border-b border-white/10 bg-[#111827] flex items-center justify-between">
        {/* LEFT */}

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <Brain size={18} className="text-white" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-white">AI Assistant</h2>

            <p className="text-[11px] text-zinc-500 mt-0.5">
              Ask doubts, optimizations & debugging
            </p>
          </div>
        </div>

        {/* STATUS */}

        <div className="px-2.5 py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-[11px]">
          Online
        </div>
      </div>

      {/* CHAT AREA */}

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#0A0F1D]">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";

          return (
            <div
              key={index}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[72%] flex gap-2.5 ${
                  isUser ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* AVATAR */}

                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? "bg-cyan-500/15 border border-cyan-500/20"
                      : "bg-violet-500/15 border border-violet-500/20"
                  }`}
                >
                  {isUser ? (
                    <User size={16} className="text-cyan-400" />
                  ) : (
                    <Bot size={16} className="text-violet-400" />
                  )}
                </div>

                {/* MESSAGE */}

                <div
                  className={`rounded-2xl px-4 py-3 border ${
                    isUser
                      ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-50 rounded-tr-md"
                      : "bg-[#111827] border-white/10 text-zinc-200 rounded-tl-md"
                  }`}
                >
                  <p className="text-[13px] leading-6 whitespace-pre-wrap">
                    {msg.parts[0].text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* LOADING */}

        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/20 flex items-center justify-center">
                <Bot size={16} className="text-violet-400" />
              </div>

              <div className="rounded-2xl rounded-tl-md px-4 py-3 bg-[#111827] border border-white/10 flex items-center gap-3">
                <Loader2 size={16} className="animate-spin text-cyan-400" />

                <span className="text-xs text-zinc-400">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-4 border-t border-white/10 bg-[#111827]"
      >
        <div className="flex items-center gap-3">
          {/* INPUT */}

          <div className="flex-1 relative">
            <input
              placeholder="Ask AI about this problem..."
              className="w-full h-[48px] rounded-2xl bg-[#0B1220] border border-white/10 pl-4 pr-12 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-cyan-500/40 transition-all"
              {...register("message", {
                required: true,
                minLength: 2,
              })}
            />

            {/* ERROR */}

            {errors.message && (
              <p className="text-red-400 text-[11px] mt-2 ml-1">
                Message must be at least 2 characters
              </p>
            )}
          </div>

          {/* SEND */}

          <button
            type="submit"
            disabled={loading}
            className="w-[48px] h-[48px] rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center hover:scale-105 transition-all disabled:opacity-50"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin text-white" />
            ) : (
              <Send size={18} className="text-white" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatAi;
