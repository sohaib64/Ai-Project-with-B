import React, { useState, useEffect, useRef } from "react";

// Gemini Chatbot Component
const GeminiChatBot = ({ isOpen, onClose }) => {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        { role: "assistant", text: "👋 Hi! I'm your car pricing assistant. Ask me anything about car values, market trends, or tips for buying/selling vehicles in Pakistan!" }
    ]);
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { role: "user", text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            // Add context to make the chatbot car-pricing focused
            const contextualPrompt = `You are a helpful car pricing assistant for the Pakistani car market. 
            The user asked: "${input}"
            
            Please provide helpful, accurate information about:
            - Car prices and valuations in Pakistan
            - Popular car models (Toyota, Honda, Suzuki, Kia, Hyundai, MG, Changan, etc.)
            - Factors affecting car prices (condition, mileage, year, color, transmission)
            - Buying and selling tips for the Pakistani market
            - Market trends and depreciation rates
            - Documentation and registration process
            - Maintenance costs and fuel efficiency
            
            Keep responses concise (2-4 paragraphs), friendly, and focused on Pakistani car market. Use PKR for currency.`;

            const res = await fetch("http://localhost:5000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: contextualPrompt
                })
            });



            if (!res.ok) {
                throw new Error(`API Error: ${res.status}`);
            }

            const data = await res.json();

            const botText =
                data?.text ||
                "Sorry, I didn't understand that.";

            const botMsg = { role: "assistant", text: botText };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    text: "⚠️ Sorry, I'm having trouble connecting to the AI service. Please check your internet connection and try again."
                }
            ]);
        }

        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border-2 border-gray-200 animate-scale-in">
            <style>{`
                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.9) translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                .animate-scale-in {
                    animation: scaleIn 0.3s ease-out forwards;
                }
            `}</style>

            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-2xl">🤖</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">AI Assistant</h3>
                        <p className="text-xs text-blue-100">Powered by Gemini</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-200 flex items-center justify-center"
                >
                    ✕
                </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.role === "user"
                                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-tr-sm"
                                : "bg-white text-gray-800 rounded-tl-sm shadow-md border border-gray-200"
                                }`}
                        >
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-md border border-gray-200">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask me anything..."
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                        disabled={loading}
                    />
                    <button
                        onClick={sendMessage}
                        disabled={!input.trim() || loading}
                        className={`px-5 py-3 rounded-xl font-bold transition-all duration-300 ${input.trim() && !loading
                            ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg transform hover:scale-105"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                            }`}
                    >
                        {loading ? "..." : "Send"}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Floating Chat Button Component
const FloatingChatButton = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <>
            {/* Floating Chat Button */}
            {!isChatOpen && (
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center text-3xl z-40 hover:scale-110 active:scale-95"
                    aria-label="Open AI Chat Assistant"
                >
                    💬
                </button>
            )}

            {/* Gemini Chatbot */}
            <GeminiChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
    );
};

export default FloatingChatButton;