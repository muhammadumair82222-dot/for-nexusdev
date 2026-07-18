import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

export default function LiveChat({ darkMode }: { darkMode: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: "Hello! Welcome to NexusDev. I'm NexusBot, your virtual business automation assistant. How can we help you scale today?",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const triggerBotResponse = async (userQuery: string, currentHistory: Message[]) => {
    setIsTyping(true);

    try {
      // Send current message and conversational history to server endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userQuery,
          history: currentHistory.map(m => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      console.warn("API route failed, falling back to local business rules:", error);
      
      // Smart offline fallback logic
      let reply = "Thank you for reaching out! A senior solutions consultant from our Swabi Headquarters will get back to you shortly. Feel free to initiate a priority chat with our founder on WhatsApp (+92-318-9105623) or leave your inquiry here.";
      const query = userQuery.toLowerCase();

      if (query.includes('pos') || query.includes('billing')) {
        reply = "Our flagship NexusPOS software includes advanced billing, offline operations, real-time inventory alerts, and multiple branch synchronization! You can test it out live right on our dedicated 'POS Software' tab in the menu above.";
      } else if (query.includes('price') || query.includes('pricing') || query.includes('cost')) {
        reply = "We offer clear, flexible pricing options. Our software services start from basic packages up to custom corporate licensing. Check out our 'Pricing' tab for full tabular breakdowns or book a custom strategy session!";
      } else if (query.includes('job') || query.includes('career') || query.includes('apply')) {
        reply = "We are actively recruiting exceptional minds! Click on our 'Careers' section to view open roles (like Senior Full-Stack Engineer and UX Designer) and apply directly using our online recruitment portal.";
      } else if (query.includes('umair') || query.includes('founder') || query.includes('ceo')) {
        reply = "NexusDev was founded by M. Umair, a senior web architect and business automation specialist dedicated to engineering premier-grade technical solutions for international clients.";
      } else if (query.includes('service') || query.includes('product') || query.includes('develop')) {
        reply = "We specialize in Custom Enterprise ERP & CRM development, Advanced POS engines, high-speed Web Portals, and Native Mobile Apps. Navigate to our 'Services' and 'Products' tabs to read our case studies!";
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        reply = "Hi there! I can guide you through our premium software catalogs, POS dashboards, portfolio summaries, or career boards. What are you looking to build today?";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-fallback-${Date.now()}`,
          sender: 'bot',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInput('');
    triggerBotResponse(userText, updatedMessages);
  };

  const handleQuickQuestion = (question: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    triggerBotResponse(question, updatedMessages);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-brand-royal text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-brand-royal/20 transition-all cursor-pointer relative"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </motion.button>

      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className={`absolute bottom-16 right-0 w-[340px] sm:w-[360px] h-[480px] rounded-3xl shadow-2xl border flex flex-col overflow-hidden z-50 ${
              darkMode ? 'bg-brand-dark border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {/* Header bar */}
            <div className="px-5 py-4 bg-brand-royal text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center relative">
                  <Bot className="w-5 h-5 text-white" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border border-brand-royal" />
                </div>
                <div>
                  <h5 className="font-bold text-sm leading-tight flex items-center gap-1">
                    NexusBot <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
                  </h5>
                  <p className="text-[10px] text-blue-100 font-medium">Always online • AI Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Pane */}
            <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((m) => {
                const isBot = m.sender === 'bot';
                return (
                  <div key={m.id} className={`flex gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}>
                    {isBot && (
                      <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center ${
                        darkMode ? 'bg-slate-800 text-brand-royal' : 'bg-slate-100 text-brand-royal'
                      }`}>
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div className="max-w-[75%]">
                      <div className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        isBot
                          ? darkMode
                            ? 'bg-slate-900 text-slate-100 border border-slate-800/80 rounded-tl-none'
                            : 'bg-slate-100 text-slate-800 rounded-tl-none'
                          : 'bg-brand-royal text-white rounded-tr-none'
                      }`}>
                        {m.text}
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono mt-0.5 block px-1">
                        {m.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-2.5 justify-start">
                  <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center ${
                    darkMode ? 'bg-slate-800 text-brand-royal' : 'bg-slate-100 text-brand-royal'
                  }`}>
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className={`px-4 py-2.5 rounded-2xl text-xs rounded-tl-none ${
                    darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <div className="flex gap-1 py-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Questions buttons bar */}
            <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-slate-800/10 overflow-x-auto shrink-0">
              {[
                'Custom Software',
                'Test NexusPOS Demo',
                'Founder Information',
                'We are hiring!'
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => handleQuickQuestion(q)}
                  className={`text-[10px] px-2.5 py-1 rounded-full border font-medium transition-all cursor-pointer whitespace-nowrap ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-brand-royal hover:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-royal hover:text-slate-900'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Footer Form */}
            <form onSubmit={handleSend} className={`p-3 border-t flex gap-2 shrink-0 ${
              darkMode ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={`flex-1 text-xs px-3.5 py-2 rounded-xl outline-none border transition-all ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-white focus:border-brand-royal'
                    : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-brand-royal'
                }`}
              />
              <button
                type="submit"
                className="p-2 bg-brand-royal text-white rounded-xl hover:bg-brand-royal/90 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
