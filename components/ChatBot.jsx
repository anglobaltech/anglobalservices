"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, User, Bot, Loader2, Maximize2, Minimize2 } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    { role: "model", text: "Hello! I am the AN Global Services assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Smart auto-scroll logic
  useEffect(() => {
    const container = document.getElementById("chat-scroll-container");
    const latestMessage = document.getElementById("latest-message");
    
    if (container) {
      if (latestMessage && latestMessage.offsetHeight > container.clientHeight * 0.7) {
        // If message is very long (takes up >70% of view), scroll to its top so user can read from beginning
        container.scrollTo({ top: latestMessage.offsetTop - 16, behavior: "smooth" });
      } else {
        // Otherwise, standard chat behavior: scroll to the very bottom
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      }
    }
  }, [messages, isOpen]);

  // Autofocus input when loading finishes
  useEffect(() => {
    if (!isLoading && isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading, isOpen]);

  // Prevent background page from scrolling when chat reaches scroll boundaries
  useEffect(() => {
    if (!isOpen) return;
    const container = document.getElementById("chat-scroll-container");
    if (!container) return;

    const handleWheel = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isAtTop = scrollTop <= 0;
      const isAtBottom = Math.abs(scrollHeight - clientHeight - scrollTop) <= 1;

      // If scrolling up at top or down at bottom, stop event from propagating to window
      if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
        e.preventDefault();
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    
    // Add user message to UI
    const newMessages = [...messages, { role: "user", text: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Format history for Gemini API
      // Gemini expects format: { role: "user" | "model", parts: [{ text: "..." }] }
      // We slice(1) to remove the initial hardcoded greeting because Gemini history must start with a 'user' turn.
      const history = messages.slice(1).map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history, message: userMessage })
      });

      const data = await response.json();
      
      if (data.reply) {
        setMessages([...newMessages, { role: "model", text: data.reply }]);
      } else {
        throw new Error(data.error || "Failed to get reply");
      }
    } catch (error) {
      console.error(error);
      const errorMsg =
        error.message && (error.message.includes("API key") || error.message.includes("unavailable"))
          ? error.message
          : "Sorry, I am having trouble connecting right now. Please try again later or contact info@anglobalservices.com.";
      setMessages([...newMessages, { role: "model", text: errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to format bold markdown and text
  const renderFormattedText = (content) => {
    const boldRegex = /(\*\*.*?\*\*)/g;
    return content.split(boldRegex).map((seg, idx) => {
      if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
        return (
          <strong key={idx} className="font-bold text-white">
            {seg.slice(2, -2)}
          </strong>
        );
      }
      return seg;
    });
  };

  // Helper to safely render text with markdown links [label](url), bare URLs, and bold markdown
  const renderMessageText = (text) => {
    if (!text) return null;
    const linkRegex = /(\[[^\]]+\]\(https?:\/\/[^\s\)]+\)|https?:\/\/[^\s\)\],]+)/g;
    return text.split(linkRegex).map((part, i) => {
      const mdMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)$/);
      if (mdMatch) {
        const [, label, url] = mdMatch;
        return (
          <a
            key={i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-100 underline underline-offset-2 font-semibold break-all hover:text-white transition-colors"
          >
            {label}
          </a>
        );
      }
      if (part.match(/^https?:\/\//)) {
        const cleanUrl = part.replace(/[.,;:)]+$/, "");
        const trailing = part.slice(cleanUrl.length);
        return (
          <span key={i} className="break-all">
            <a
              href={cleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-100 underline underline-offset-2 font-semibold break-all hover:text-white transition-colors"
            >
              {cleanUrl}
            </a>
            {trailing}
          </span>
        );
      }
      return <span key={i}>{renderFormattedText(part)}</span>;
    });
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => { setIsOpen(true); setIsExpanded(false); }}
        className={`fixed bottom-6 right-6 z-50 py-3 px-5 bg-[#0075B6] text-white rounded-full shadow-[0_10px_25px_-5px_rgba(0,117,182,0.5)] hover:scale-105 hover:bg-[#005a8f] transition-all duration-300 ease-in-out items-center gap-3 group cursor-pointer ${isOpen ? "hidden" : "flex"}`}
        aria-label="Open Chat"
      >
        <div className="relative">
          <Bot size={28} className="group-hover:rotate-12 transition-transform duration-300" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 border-2 border-[#0075B6] rounded-full animate-pulse"></span>
        </div>
        <div className="flex flex-col items-start leading-tight">
          <span className="font-extrabold text-[15px] tracking-wide">Ask AI Assistant</span>
          <span className="text-[10px] text-blue-100 uppercase tracking-widest font-semibold">Online</span>
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          id="chatbot-window"
          className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-5 overscroll-contain transition-all duration-300 ease-in-out ${
            isExpanded
              ? "w-auto sm:w-[650px] max-w-[700px] max-h-[80vh] h-[80vh]"
              : "w-auto sm:w-[400px] max-w-[420px] max-h-[600px] h-[80vh]"
          }`}
        >
          
          {/* Header */}
          <div className="bg-[#0075B6] p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Bot size={24} />
              <h3 className="font-bold text-lg">Support Assistant</h3>
            </div>
            <div className="flex items-center gap-1">
              {/* Expand / Collapse button */}
              <button
                onClick={() => setIsExpanded((prev) => !prev)}
                className="text-white/80 hover:text-white hover:bg-[#005a8f] p-1 rounded transition-colors cursor-pointer"
                title={isExpanded ? "Collapse chat" : "Expand chat"}
                aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
              >
                {isExpanded ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-[#005a8f] p-1 rounded transition-colors cursor-pointer"
                title="Close chat"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Messages Area Container */}
          <div className="relative flex-1 overflow-hidden bg-[#f0f9ff] flex flex-col">
            {/* Scrollable Messages Area */}
            <div id="chat-scroll-container" className="flex-1 p-3.5 sm:p-4 overflow-y-auto overscroll-contain flex flex-col gap-3.5 scroll-smooth bg-[#f0f9ff]">
              {messages.map((msg, index) => {
                const isUser = msg.role === 'user';
                return (
                  <div 
                    key={index}
                    id={index === messages.length - 1 ? "latest-message" : undefined}
                    className={`w-full flex ${isUser ? 'justify-end' : 'justify-center'}`}
                  >
                    {isUser ? (
                      <div className="flex items-start gap-2 max-w-[85%] ml-auto flex-row-reverse">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[#0a192f] text-white shadow-xs">
                          <User size={16} />
                        </div>
                        <div className="p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap bg-[#0a192f] text-white rounded-tr-none shadow-xs break-words">
                          {renderMessageText(msg.text)}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-start w-full max-w-[96%] sm:max-w-[94%]">
                        <div className="flex items-center gap-1.5 mb-1 px-1">
                          <div className="w-5 h-5 rounded-full bg-blue-100 text-[#0075B6] flex items-center justify-center shadow-xs">
                            <Bot size={13} />
                          </div>
                          <span className="text-[11px] font-semibold text-gray-500 tracking-wide">Support Assistant</span>
                        </div>
                        <div className="w-full p-3.5 rounded-2xl rounded-tl-sm text-sm leading-relaxed whitespace-pre-wrap bg-[#0075B6] text-white shadow-sm break-words">
                          {renderMessageText(msg.text)}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              
              {isLoading && (
                <div className="w-full flex justify-center">
                  <div className="flex flex-col items-start w-full max-w-[96%] sm:max-w-[94%]">
                    <div className="flex items-center gap-1.5 mb-1 px-1">
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-[#0075B6] flex items-center justify-center shadow-xs">
                        <Bot size={13} />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-500 tracking-wide">Support Assistant</span>
                    </div>
                    <div className="p-3 px-4 rounded-2xl rounded-tl-sm bg-[#0075B6] text-white flex items-center gap-2 shadow-xs">
                      <Loader2 size={16} className="animate-spin text-white" />
                      <span className="text-xs text-blue-100 font-medium">Generating response...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <form onSubmit={sendMessage} className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-3 rounded-full text-sm text-gray-900 placeholder:text-gray-700 placeholder:font-medium bg-white transition-colors duration-150"
                style={{
                  border: isInputFocused ? "2.5px solid #0075B6" : "2px solid #000000",
                  outline: "none",
                  boxShadow: "none",
                }}
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-3 bg-[#0075B6] text-white rounded-full hover:bg-[#005a8f] disabled:opacity-50 disabled:hover:bg-[#0075B6] transition-colors flex-shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
          
        </div>
      )}
    </>
  );
}
