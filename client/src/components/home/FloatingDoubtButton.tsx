// Floating Doubt & Help Desk trigger button
// Authored by Niyati (Roll: 2410991298)
import React, { useState } from 'react';
import { Headphones, X, Send, Sparkles, MessageSquare } from 'lucide-react';

export const FloatingDoubtButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    {
      sender: 'ai',
      text: 'Namaste! I am your 24x7 Chitkara Wallah Doubt Engine. Ask me anything about NEET, JEE, MERN Stack, or your batch syllabus!'
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userText = query;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setQuery('');

    setTimeout(() => {
      let reply = `Great question regarding "${userText.slice(0, 30)}..."! In Chitkara Wallah, faculty provides detailed step-by-step video solutions and formula blueprints in DPPs. Keep studying consistently!`;
      if (userText.toLowerCase().includes('neet') || userText.toLowerCase().includes('biology')) {
        reply = 'For NEET Biology, revise NCERT line-by-line! Focus on Human Physiology and Genetics questions in our Daily Practice Problems.';
      } else if (userText.toLowerCase().includes('hls') || userText.toLowerCase().includes('signed')) {
        reply = 'In Project 15 architecture, secure media delivery uses 5-minute expiring cryptographic HMAC tokens and client email watermarks to stop piracy!';
      }
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Headphone Button (Matching PW purple headphone icon) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-pw-primary hover:bg-pw-primaryDark text-white shadow-2xl flex items-center justify-center transform hover:scale-105 active:scale-95 transition-all focus:outline-none ring-4 ring-purple-200"
          title="24x7 CW Doubt Solver"
        >
          <Headphones className="w-7 h-7" />
        </button>
      )}

      {/* Pop-up Chat Assistant */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[460px] animate-in fade-in slide-in-from-bottom-4">
          
          {/* Header */}
          <div className="bg-pw-primary text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">24x7 CW Doubt Assistant</h4>
                <p className="text-[10px] text-purple-200">Online & Ready to Help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-pw-primary text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask your doubt..."
              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-pw-primary"
            />
            <button
              type="submit"
              className="p-2 bg-pw-primary hover:bg-pw-primaryDark text-white rounded-xl shadow transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
