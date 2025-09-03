"use client";

import React, { useState } from "react";

export default function EmailSender() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      // Call the API
      const response = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ to, subject, body }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      setMessage({ 
        text: data.message || "Email sent successfully!", 
        type: "success" 
      });
      
      // Clear form on success
      setTo("");
      setSubject("");
      setBody("");
    } catch (err) {
      setMessage({ 
        text: err instanceof Error ? err.message : 'An unknown error occurred', 
        type: "error" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-blue-100">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Recipient Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-blue-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                type="email"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                required
                className="w-full pl-10 px-4 py-2.5 bg-blue-900/20 border border-blue-800/50 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-blue-100"
                placeholder="recipient@example.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Subject
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-blue-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full pl-10 px-4 py-2.5 bg-blue-900/20 border border-blue-800/50 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-blue-100"
                placeholder="Email subject"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Email Body
          </label>
          <div className="relative">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              className="w-full h-40 px-4 py-3 bg-blue-900/20 border border-blue-800/50 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-blue-100"
              placeholder="Write your email content here..."
            ></textarea>
          </div>
          <p className="mt-1.5 text-xs text-blue-300/70">
            Use the Model Context Protocol to help generate professional emails.
          </p>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            type="button"
            onClick={() => {
              setBody(`Dear Recipient,

I hope this email finds you well. I wanted to reach out regarding the resume I submitted for your consideration.

Thank you for your time and I look forward to hearing from you.

Best regards,
[Your Name]`);
            }}
            className="text-blue-300 hover:text-blue-200 text-sm flex items-center"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Insert Template
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
              isLoading
                ? 'bg-blue-900/50 text-blue-300/50 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-600/20 active:scale-[0.98]'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </div>
            ) : (
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Email
              </div>
            )}
          </button>
        </div>
      </form>

      {message.text && (
        <div className={`mt-5 px-4 py-3 rounded-lg flex items-start ${
          message.type === "error" 
            ? "bg-red-900/20 border border-red-800/50 text-red-300" 
            : "bg-green-900/20 border border-green-800/50 text-green-300"
        }`}>
          <svg className={`w-5 h-5 mr-2 flex-shrink-0 mt-0.5 ${
            message.type === "error" ? "text-red-400" : "text-green-400"
          }`} fill="currentColor" viewBox="0 0 20 20">
            {message.type === "error" ? (
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            )}
          </svg>
          <span>{message.text}</span>
        </div>
      )}
    </div>
  );
}
