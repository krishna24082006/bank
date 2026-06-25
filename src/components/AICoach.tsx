import { useState, useEffect, useRef } from "react";
import { UserProfile, ChatMessage } from "../types";

interface AICoachProps {
  profile: UserProfile;
}

export default function AICoach({ profile }: AICoachProps) {
  const [greeting, setGreeting] = useState("Hello");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "ai",
      text: `Hello ${profile.name}! I have analyzed your spending for this month. You've saved ${profile.id === "sarah" ? "12%" : "8%"} more than last month. Ready to grow your wealth? Ask me anything about your finances!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Interactive Limit State
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [limitValue, setLimitValue] = useState(profile.id === "arjun" ? 5000 : 250);
  const [savedLimit, setSavedLimit] = useState<number | null>(null);

  // Chat message container ref for auto-scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamic greeting based on time of day
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  useEffect(() => {
    // Auto-scroll to the bottom of the chat list
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          context: profile,
          history: messages.slice(-6) // Send last few messages for memory context
        })
      });

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.text || "I apologize, I am experiencing temporary difficulty accessing my knowledge base. Please try again shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: "ai",
        text: `I apologize, there was an issue communicating with our coach server. Here's a quick analysis of your data: You currently have a Financial Health score of ${profile.healthScore}/100 and assets totaling ${profile.currency}${profile.assets.toLocaleString()}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const startVoiceSimulation = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const simulatedPrompts = [
        "How is my spending for this month?",
        "Should I invest in Mutual Funds?",
        "What is my Financial Health score?"
      ];
      const randomPrompt = simulatedPrompts[Math.floor(Math.random() * simulatedPrompts.length)];
      setInputValue(randomPrompt);
    }, 2500);
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto py-8 px-4">
      {/* AI Assistant Greeting Area */}
      <section className="flex flex-col items-center text-center max-w-xl mx-auto">
        <div className="relative w-24 h-24 mb-4">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full ai-pulse"></div>
          <div className="absolute inset-2 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg border border-blue-400/20">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              smart_toy
            </span>
          </div>
        </div>
        <h1 className="font-sans text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight">
          {greeting}, {profile.name}
        </h1>
        <p className="text-slate-500 font-medium text-sm md:text-base mt-2">
          I've analyzed your spending for November. You've saved {profile.id === "sarah" ? "12%" : "8%"} more than last month. Ready to grow your wealth?
        </p>
      </section>

      {/* Dynamic Bento Feed */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* AI Insight Card: Spending */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm flex flex-col gap-4 border-l-4 border-l-teal-600 premium-shadow">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2 text-teal-600 font-bold">
              <span className="material-symbols-outlined">analytics</span>
              <span className="text-base font-bold">Spending Insight</span>
            </div>
            <span className="bg-teal-50 text-teal-600 border border-teal-100 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Optimized
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <p className="text-slate-500 font-medium text-sm md:text-base leading-relaxed mb-4">
                You spent <span className="text-slate-800 font-bold">{profile.currency}1,240</span> on dining this month. Reducing this by 10% could add <span className="text-teal-600 font-extrabold">{profile.currency}124</span> to your goal.
              </p>
              <button
                onClick={() => setShowLimitModal(true)}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                {savedLimit ? `Limit: ${profile.currency}${savedLimit}` : "Set Limit"}
              </button>
            </div>
            
            {/* SVG Interactive Chart */}
            <div className="w-full md:w-48 h-32 bg-slate-50 rounded-2xl flex items-end justify-between p-4 gap-2 border border-slate-100/80">
              <div className="w-full bg-slate-200 rounded-t-lg transition-all duration-500 hover:bg-blue-300" style={{ height: "60%" }} title="Week 1"></div>
              <div className="w-full bg-slate-200 rounded-t-lg transition-all duration-500 hover:bg-blue-300" style={{ height: "85%" }} title="Week 2"></div>
              <div className="w-full bg-blue-600 rounded-t-lg transition-all duration-500 hover:scale-105" style={{ height: "45%" }} title="Week 3 (Current)"></div>
              <div className="w-full bg-slate-200 rounded-t-lg transition-all duration-500 hover:bg-blue-300" style={{ height: "70%" }} title="Week 4"></div>
              <div className="w-full bg-slate-200 rounded-t-lg transition-all duration-500 hover:bg-blue-300" style={{ height: "55%" }} title="Week 5"></div>
            </div>
          </div>
        </div>

        {/* AI Insight Card: Next Move */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm bg-gradient-to-br from-white to-blue-50/20 flex flex-col justify-between premium-shadow">
          <div>
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-4">
              <span className="material-symbols-outlined font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
                auto_awesome
              </span>
              <span className="text-base font-bold">Next Move</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-2 leading-tight">Idle Cash Alert</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              You have {profile.currency}5,000 sitting in your checking account. It could earn 7.2% APY in a Fixed Deposit.
            </p>
          </div>
          <button
            onClick={() => handleSendMessage("Tell me more about the 7.2% Fixed Deposit offer.")}
            className="mt-4 text-blue-600 font-extrabold text-sm flex items-center gap-1 hover:underline group cursor-pointer text-left"
          >
            Explore FDs{" "}
            <span className="material-symbols-outlined text-sm font-bold group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* Limit Modal Overlay */}
      {showLimitModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowLimitModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <span className="material-symbols-outlined font-semibold">close</span>
            </button>
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">tune</span>
              Set Monthly Limit
            </h3>
            <p className="text-slate-400 text-xs font-semibold mb-6">Adjust your threshold limit below to track dining out habits easily.</p>
            
            <div className="space-y-6">
              <div className="text-center bg-blue-50/40 py-4 rounded-2xl border border-blue-100/30">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Threshold Limit</span>
                <span className="text-3xl font-black text-blue-900">
                  {profile.currency}{limitValue.toLocaleString()}
                </span>
              </div>
              
              <div className="space-y-2">
                <input
                  type="range"
                  min={profile.id === "arjun" ? 1000 : 50}
                  max={profile.id === "arjun" ? 20000 : 1000}
                  step={profile.id === "arjun" ? 500 : 25}
                  value={limitValue}
                  onChange={(e) => setLimitValue(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>MIN</span>
                  <span>MAX</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSavedLimit(limitValue);
                    setShowLimitModal(false);
                    handleSendMessage(`I've set my dining out monthly limit to ${profile.currency}${limitValue}. Please track this budget and alert me.`);
                  }}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg active:scale-95"
                >
                  Save Limit
                </button>
                <button
                  onClick={() => setShowLimitModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Products */}
      <section>
        <h2 className="text-lg font-bold text-slate-700 mb-4 px-1">Recommended Products</h2>
        <div className="flex overflow-x-auto hide-scrollbar gap-4 pb-2">
          {/* Card 1 */}
          <div
            onClick={() => handleSendMessage("How can I start a Fixed Deposit and what are the rates?")}
            className="min-w-[280px] flex-1 bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm flex flex-col gap-3 group hover:border-blue-500/50 hover:shadow-md transition-all duration-300 cursor-pointer premium-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100/50 flex items-center justify-center text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
              <span className="material-symbols-outlined text-2xl">account_balance</span>
            </div>
            <h4 className="font-extrabold text-slate-800 text-base">Fixed Deposit</h4>
            <p className="text-slate-400 font-semibold text-xs leading-relaxed">
              Secure your future with guaranteed returns up to 7.5%.
            </p>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
              <span className="text-blue-600 font-extrabold text-xs">Get Started</span>
              <span className="material-symbols-outlined text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div
            onClick={() => handleSendMessage("How do I start a Mutual Fund SIP?")}
            className="min-w-[280px] flex-1 bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm flex flex-col gap-3 group hover:border-teal-500/50 hover:shadow-md transition-all duration-300 cursor-pointer premium-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-100/50 flex items-center justify-center text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
              <span className="material-symbols-outlined text-2xl">show_chart</span>
            </div>
            <h4 className="font-extrabold text-slate-800 text-base">Mutual Fund SIP</h4>
            <p className="text-slate-400 font-semibold text-xs leading-relaxed">
              Start small with {profile.currency}50/mo. Invest in high-growth equity funds.
            </p>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
              <span className="text-teal-600 font-extrabold text-xs">View Plans</span>
              <span className="material-symbols-outlined text-teal-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div
            onClick={() => handleSendMessage("Tell me about Smart AutoPay based on cashflow.")}
            className="min-w-[280px] flex-1 bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm flex flex-col gap-3 group hover:border-amber-500/50 hover:shadow-md transition-all duration-300 cursor-pointer premium-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100/50 flex items-center justify-center text-amber-600 transition-colors duration-300 group-hover:bg-amber-600 group-hover:text-white">
              <span className="material-symbols-outlined text-2xl">published_with_changes</span>
            </div>
            <h4 className="font-extrabold text-slate-800 text-base">Smart AutoPay</h4>
            <p className="text-slate-400 font-semibold text-xs leading-relaxed">
              Never miss a bill. AI-scheduled payments based on cashflow.
            </p>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
              <span className="text-amber-600 font-extrabold text-xs">Activate Now</span>
              <span className="material-symbols-outlined text-amber-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Conversational Interface Layer */}
      <section className="bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm premium-shadow flex flex-col h-[500px]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm font-bold text-slate-700">Lumina AI Financial Coach</span>
          </div>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">SECURE CHAT</p>
        </div>

        {/* Chat History Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 hide-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2.5 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {msg.sender === "ai" && (
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                  <span className="material-symbols-outlined text-base font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
                    smart_toy
                  </span>
                </div>
              )}
              <div
                className={`px-4 py-3 rounded-2xl shadow-sm text-sm font-medium leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white rounded-tr-none"
                    : "bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/20"
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <div
                  className={`text-[9px] mt-1 text-right ${
                    msg.sender === "user" ? "text-blue-100" : "text-slate-400"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-end gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                <span className="material-symbols-outlined text-base font-semibold animate-spin" style={{ fontVariationSettings: "'FILL' 1" }}>
                  sync
                </span>
              </div>
              <div className="bg-slate-100 text-slate-500 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1.5 border border-slate-200/20">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Grid */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => handleSendMessage("How is my spending for this month?")}
            className="bg-slate-50 border border-slate-200/40 text-slate-500 hover:text-blue-600 hover:bg-blue-50/20 hover:border-blue-200/40 rounded-xl px-3 py-2 text-xs font-semibold text-left transition-all truncate"
          >
            "How is my spending?"
          </button>
          <button
            onClick={() => handleSendMessage("Open a Fixed Deposit account.")}
            className="bg-slate-50 border border-slate-200/40 text-slate-500 hover:text-blue-600 hover:bg-blue-50/20 hover:border-blue-200/40 rounded-xl px-3 py-2 text-xs font-semibold text-left transition-all truncate"
          >
            "Open a Fixed Deposit"
          </button>
          <button
            onClick={() => handleSendMessage("What is my current Investment Portfolio risk?")}
            className="bg-slate-50 border border-slate-200/40 text-slate-500 hover:text-blue-600 hover:bg-blue-50/20 hover:border-blue-200/40 rounded-xl px-3 py-2 text-xs font-semibold text-left transition-all truncate"
          >
            "Investment Portfolio"
          </button>
          <button
            onClick={() => handleSendMessage("Send money to John.")}
            className="bg-slate-50 border border-slate-200/40 text-slate-500 hover:text-blue-600 hover:bg-blue-50/20 hover:border-blue-200/40 rounded-xl px-3 py-2 text-xs font-semibold text-left transition-all truncate"
          >
            "Send money to John"
          </button>
        </div>

        {/* Dynamic Voice Recording bar if simulated */}
        {isListening && (
          <div className="mb-3 px-4 py-2 bg-red-50 border border-red-100 text-red-600 font-bold rounded-xl text-xs flex items-center justify-between animate-pulse">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">graphic_eq</span>
              Listening and analyzing voice...
            </span>
            <button onClick={() => setIsListening(false)} className="text-[10px] hover:underline uppercase">Cancel</button>
          </div>
        )}

        {/* Input Controls Bar */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 p-1.5 rounded-2xl">
          <button
            onClick={() => handleSendMessage("What other smart features does Lumina offer?")}
            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"
          >
            <span className="material-symbols-outlined">add_circle</span>
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
            placeholder="Ask Lumina anything..."
            className="flex-1 bg-transparent border-none text-sm text-slate-800 placeholder-slate-400 font-semibold focus:outline-none focus:ring-0 px-2 py-1.5"
          />
          <div className="flex items-center gap-1">
            <button
              onClick={startVoiceSimulation}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                isListening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 active:scale-95"
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                {isListening ? "graphic_eq" : "mic"}
              </span>
            </button>
            <button
              onClick={() => handleSendMessage(inputValue)}
              className="w-11 h-11 text-blue-600 flex items-center justify-center hover:bg-blue-50 rounded-xl transition-all active:scale-95"
            >
              <span className="material-symbols-outlined font-semibold">send</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
