import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, X, ChevronRight, MessageSquare } from "lucide-react";
import Markdown from "react-markdown";
import { useLanguage } from "../../context/LanguageContext";

export const AIChat = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "model", text: string }[]>([
    { role: "model", text: t.chat.welcome }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: "model", text: data.text }]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: "model", text: t.chat.error }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[1000]">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-[350px] md:w-[450px] h-[600px] glass-panel bg-[var(--color-bg-base)]/90 backdrop-blur-3xl rounded-[40px] flex flex-col overflow-hidden mb-6 shadow-2xl border-[var(--color-border-glass)] text-[var(--color-text-base)]"
          >
            <div className="p-6 bg-[var(--color-text-base)]/5 border-b border-[var(--color-border-glass)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--color-text-base)] rounded-xl flex items-center justify-center text-[var(--color-bg-base)]">
                  <Cpu size={20} />
                </div>
                <div>
                   <h4 className="font-bold text-sm">CODLAB AI</h4>
                   <span className="text-[10px] text-[var(--color-accent)] font-bold uppercase tracking-widest flex items-center gap-1">
                     <span className="w-1.5 h-1.5 bg-[var(--color-accent)] rounded-full" /> Online
                   </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-[var(--color-text-base)]/5 flex items-center justify-center hover:bg-[var(--color-text-base)]/10 transition-colors"
                id="close-chat"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={`msg-${i}`} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-[var(--color-text-base)] text-[var(--color-bg-base)] font-medium" 
                      : "glass-panel border-[var(--color-border-glass)] text-[var(--color-text-muted)] font-light"
                  }`}>
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="glass-panel border-[var(--color-border-glass)] p-4 rounded-2xl flex gap-1">
                      <span className="w-1.5 h-1.5 bg-[var(--color-text-base)]/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-[var(--color-text-base)]/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-[var(--color-text-base)]/40 rounded-full animate-bounce" />
                   </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-6 border-t border-[var(--color-border-glass)] flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                className="flex-1 h-12 px-6 bg-[var(--color-text-base)]/5 border border-[var(--color-border-glass)] rounded-2xl focus:border-[var(--color-text-base)]/20 outline-none transition-all text-sm font-medium"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-12 h-12 bg-[var(--color-text-base)] text-[var(--color-bg-base)] rounded-2xl flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-50"
              >
                <ChevronRight size={20} />
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.button
            key="chat-trigger"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-20 h-20 bg-[var(--color-text-base)] text-[var(--color-bg-base)] rounded-[28px] flex items-center justify-center shadow-2xl group relative overflow-hidden"
            id="open-chat"
          >
            <div className="absolute inset-0 bg-[var(--color-accent)] scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full opacity-5" />
            <MessageSquare size={32} />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-accent)] rounded-full border-4 border-[var(--color-bg-base)]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
