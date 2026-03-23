import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, AlertCircle } from "lucide-react";
import { useSendChatMessage } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm the Auwal Business AI Assistant. I'm here to help you plan your perfect website or app. Tell me — what are you looking to build today?"
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));

  const chatMutation = useSendChatMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatMutation.isPending]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      const result = await chatMutation.mutateAsync({
        data: {
          messages: [...messages, userMsg],
          sessionId
        }
      });
      
      setMessages(prev => [...prev, { role: "assistant", content: result.message }]);
    } catch (error) {
      console.error("Chat error", error);
      // Let user know it failed
    }
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden bg-background">
      <ParticleBackground />
      <Navbar />
      
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto px-4 sm:px-6 pt-24 pb-6 relative z-10">
        
        {/* Header */}
        <div className="glass-panel rounded-t-2xl p-4 border-b border-white/5 flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center relative">
              <Bot className="w-5 h-5 text-background" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-card rounded-full"></div>
            </div>
            <div>
              <h2 className="font-bold text-foreground">Auwal AI Assistant</h2>
              <p className="text-xs text-primary">Online • Ready to plan</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setMessages([messages[0]])}>
            New Chat
          </Button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 glass-panel border-y-0 p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6 bg-card/60">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-white/10' : 'bg-primary/20 text-primary'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,255,204,0.2)] rounded-tr-none' 
                    : 'bg-white/5 border border-white/10 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {chatMutation.isPending && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex gap-1 items-center h-[52px]">
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
              </div>
            </motion.div>
          )}

          {chatMutation.isError && (
             <div className="flex gap-2 items-center text-destructive text-sm mx-auto p-2 bg-destructive/10 rounded-lg">
               <AlertCircle className="w-4 h-4" />
               Failed to connect to AI. Please try again.
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="glass-panel rounded-b-2xl p-4 border-t border-white/5">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Input 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="E.g. I need a new e-commerce website for my clothing brand..."
              className="flex-1 bg-black/40 border-white/10 focus-visible:border-primary/50 rounded-xl"
              disabled={chatMutation.isPending}
            />
            <Button 
              type="submit" 
              variant="glow" 
              size="icon" 
              disabled={!input.trim() || chatMutation.isPending}
              className="w-12 h-12 rounded-xl shrink-0"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <div className="text-center mt-2">
            <span className="text-xs text-muted-foreground flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-primary" /> AI can make mistakes. Verify important information.
            </span>
          </div>
        </div>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,255,204,0.3); }
      `}} />
    </div>
  );
}
