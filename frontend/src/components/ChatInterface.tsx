"use client";

import React, { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    const userMessage: Message = { role: "user", content: input };
    setMessages((prev: Message[]) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          message: input,
          // Include conversation history for context
          history: messages.map((msg: Message) => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        role: "assistant",
        content: data.response || "I'm sorry, I couldn't process your request."
      };
      
      setMessages((prev: Message[]) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage: Message = {
        role: "assistant",
        content: err instanceof Error 
          ? `Error: ${err.message}` 
          : "An unknown error occurred"
      };
      setMessages((prev: Message[]) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-blue-900/20 border border-blue-800/50 rounded-lg overflow-hidden shadow-lg">
      <div className="px-4 py-3 bg-gradient-to-r from-blue-800/40 to-indigo-800/40 border-b border-blue-800/50 flex items-center justify-between">
        <div className="flex items-center">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-8 h-8 rounded-full flex items-center justify-center mr-3">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <h2 className="text-lg font-medium text-blue-100">AI Assistant</h2>
        </div>
        <div className="flex items-center">
          <div className="flex items-center px-2 py-1 rounded-full bg-blue-600/30 border border-blue-500/30">
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-1.5 animate-pulse"></div>
            <span className="text-blue-300 text-xs font-medium">Online</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto bg-slate-900/30 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="bg-blue-700/20 p-4 rounded-full">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <h3 className="text-blue-200 font-medium mb-1">How can I help you today?</h3>
              <p className="text-blue-300/70 text-sm max-w-md">
                Ask me questions about your resume, career advice, or how to improve your job application materials.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 w-full max-w-md mt-2">
              <button 
                onClick={() => setInput("How can I improve my resume?")}
                className="p-2 bg-blue-800/30 hover:bg-blue-800/40 text-blue-200 text-sm rounded-lg text-left transition-colors border border-blue-800/50"
              >
                How can I improve my resume?
              </button>
              <button 
                onClick={() => setInput("Write a cover letter for me")}
                className="p-2 bg-blue-800/30 hover:bg-blue-800/40 text-blue-200 text-sm rounded-lg text-left transition-colors border border-blue-800/50"
              >
                Write a cover letter for me
              </button>
            </div>
          </div>
        ) : (
          messages.map((message: Message, index: number) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-3 rounded-2xl max-w-[85%] ${
                  message.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-none"
                    : "bg-blue-900/40 text-blue-100 border border-blue-800/50 rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-wrap">{message.content}</div>
                <div className={`text-xs mt-1 ${message.role === "user" ? "text-blue-200" : "text-blue-300/70"}`}>
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-blue-900/40 text-blue-200 p-3 rounded-2xl rounded-tl-none border border-blue-800/50">
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-3 border-t border-blue-800/50 bg-slate-900/40">
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 bg-blue-900/30 text-blue-100 border border-blue-800/50 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`px-4 py-2.5 rounded-lg transition-all ${
              isLoading || !input.trim()
                ? 'bg-blue-900/50 text-blue-300/50 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-600/20 active:scale-[0.98]'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
