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

    // Simulate API call with mock response
    setTimeout(() => {
      if (to && subject && body) {
        setMessage({ 
          text: "Email sent successfully!", 
          type: "success" 
        });
        
        // Clear form on success
        setTo("");
        setSubject("");
        setBody("");
      } else {
        setMessage({ 
          text: "Please fill in all fields", 
          type: "error" 
        });
      }
      setIsLoading(false);
    }, 2000);
  };

  const insertTemplate = () => {
    setBody(`Dear Hiring Manager,

I hope this email finds you well. I am writing to express my interest in the position at your company and wanted to follow up on my resume submission.

I believe my skills and experience would be a valuable addition to your team, and I would welcome the opportunity to discuss how I can contribute to your organization.

Thank you for your time and consideration. I look forward to hearing from you.

Best regards,
[Your Name]`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-4">
          <span className="text-blue-500 text-2xl">✉️</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Email</h2>
        <p className="text-gray-600">Compose and send professional emails with ease</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Form Header */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">New Message</h3>
        </div>

        <div className="p-6 space-y-6">
          {/* Recipient and Subject Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">@</span>
                </div>
                <input
                  type="email"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 text-gray-900 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="recipient@example.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">📝</span>
                </div>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 text-gray-900 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Email subject"
                />
              </div>
            </div>
          </div>

          {/* Email Body */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <button
                type="button"
                onClick={insertTemplate}
                className="text-blue-600 hover:text-blue-700 text-sm flex items-center transition-colors"
              >
                <span className="mr-1">✍️</span>
                Use Template
              </button>
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              className="w-full h-48 px-4 py-3 text-gray-900 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              placeholder="Write your email content here..."
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-gray-500">
                Character count: {body.length}
              </p>
              <p className="text-xs text-gray-500">
                Use professional language for better impact
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={isLoading || !to.trim() || !subject.trim() || !body.trim()}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 flex items-center"
            >
              {isLoading ? (
                <>
                  <span className="animate-pulse mr-2">⏳</span>
                  Sending...
                </>
              ) : (
                <>
                  <span className="mr-2">📤</span>
                  Send Email
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {message.text && (
        <div className={`p-4 rounded-xl border-l-4 ${
          message.type === "error" 
            ? "bg-red-50 border-red-400" 
            : "bg-green-50 border-green-400"
        }`}>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {message.type === "error" ? (
                <span className="text-red-400 text-lg">❌</span>
              ) : (
                <span className="text-green-400 text-lg">✅</span>
              )}
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${
                message.type === "error" ? "text-red-800" : "text-green-800"
              }`}>
                {message.text}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}