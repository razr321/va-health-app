import { useState, useRef, useEffect } from "react";
import { Plus, Zap, FileText, Sparkles, Info, Send } from "lucide-react";
import BackHeader from "../components/BackHeader";
import ChatBubble from "../components/ChatBubble";
import { chatMessages, cannedAIResponses } from "../data/kantaraData";

export default function AIAdvisor() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);
  const responseIdx = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const handleSend = () => {
    if (!input.trim() || thinking) return;
    const userMsg = { role: "user", text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const aiText = cannedAIResponses[responseIdx.current % cannedAIResponses.length];
      responseIdx.current++;
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: aiText, time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
      ]);
      setThinking(false);
    }, 2000);
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-va-border">
        <button onClick={() => history.back()} className="text-va-link font-semibold text-base flex items-center gap-0">
          <span className="text-lg mr-0.5">‹</span> Back
        </button>
        <span className="font-bold text-va-dark text-base">Personal AI Advisor</span>
        <button onClick={() => alert("This is a mock")} className="text-va-link">
          <Plus size={22} />
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-va-border">
        <div className="flex items-center gap-1 text-va-secondary text-sm">
          <Zap size={14} /> Auto <span className="text-xs">▾</span>
        </div>
        <FileText size={16} className="text-va-secondary" />
        <Sparkles size={16} className="text-va-secondary" />
        <Info size={16} className="text-va-secondary" />
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 px-4 py-2">
        <span className="w-2 h-2 rounded-full bg-va-green" />
        <span className="text-sm text-va-green font-semibold">healthy</span>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {messages.map((msg, i) => (
          <ChatBubble key={i} role={msg.role} text={msg.text} time={msg.time} />
        ))}
        {thinking && (
          <div className="flex items-center gap-2 text-va-secondary text-sm mb-3">
            <div className="w-8 h-8 rounded-full bg-va-light flex items-center justify-center">
              <Sparkles size={14} />
            </div>
            Thinking...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Footer */}
      <div className="border-t border-va-border px-4 py-2">
        <p className="text-[10px] text-va-secondary text-center mb-2">
          AI Advisor can make mistakes. Check important information.
        </p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me about your health data..."
            className="flex-1 bg-va-light rounded-full px-4 py-2.5 text-sm text-va-dark outline-none placeholder:text-va-secondary"
          />
          <button
            onClick={handleSend}
            className="w-10 h-10 rounded-full bg-va-link flex items-center justify-center shrink-0"
          >
            <Send size={16} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
