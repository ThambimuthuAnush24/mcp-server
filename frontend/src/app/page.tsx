"use client";

import React, { useState } from "react";
import ResumeParser from "@/components/ResumeParserNew";
import EmailSender from "@/components/EmailSenderNew";
import ChatInterface from "@/components/ChatInterface";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'resume' | 'email' | 'chat'>('resume');

  const tabs = [
    {
      id: 'resume',
      name: 'Resume Parser',
      description: 'Upload and analyze your resume',
      icon: '📄',
      color: 'from-blue-600 to-cyan-600',
      hoverColor: 'hover:bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      id: 'email',
      name: 'Email Sender',
      description: 'Send professional emails',
      icon: '✉️',
      color: 'from-purple-600 to-pink-600',
      hoverColor: 'hover:bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      id: 'chat',
      name: 'AI Assistant',
      description: 'Chat about your resume',
      icon: '💬',
      color: 'from-green-600 to-emerald-600',
      hoverColor: 'hover:bg-green-50',
      textColor: 'text-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white">


      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMTIxMjEiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTYgNnY2aDZ2LTZoLTZ6bTYgMHY2aDZ2LTZoLTZ6bTYtMTJ2NmgtNnY2aDZ2NmgtMTJ2LTZoLTZ2LTEyaDZ2LTZoMTJ6bS0xOCAwdjZoLTZ2LTZoNnptLTYgNnY2aC02di02aDZ6bS02IDB2NmgtNnYtNmg2em0tNiAwdjZoLTZ2LTZoNnptNjAtMTJ2NmgtNnY2aDZ2NmgtMTJ2LTZoLTZ2LTEyaDZ2LTZoMTJ6bS0xOCAwdjZoLTZ2LTZoNnptLTYgNnY2aC02di02aDZ6bS02IDB2NmgtNnYtNmg2em0tNiAwdjZoLTZ2LTZoNnptNTQtNnY2aC02di02aDZ6bS00OCAwdjZoLTZ2LTZoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full opacity-5 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-400 rounded-full opacity-5 animate-pulse duration-5000"></div>
        <div className="absolute top-2/3 left-2/3 w-48 h-48 bg-cyan-400 rounded-full opacity-5 animate-pulse duration-3000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="backdrop-blur-md bg-black/30 border-b border-white/10 shadow-xl sticky top-0">
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 p-2 rounded-lg shadow-lg flex items-center justify-center">
                  <div className="text-lg">🚀</div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300">
                    Smart Resume Assistant
                  </h1>
                  <p className="text-blue-100/70 text-xs">
                    Powered by <span className="font-medium text-blue-300">Model Context Protocol</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="hidden sm:flex items-center px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-emerald-300 text-sm font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-blue-100 mb-3">What would you like to do today?</h2>
            <p className="text-blue-200/70 max-w-2xl mx-auto">
              Choose from our powerful tools to analyze resumes, send emails, or chat with AI about your documents.
            </p>
          </div>

          {/* Tab Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 ${
                  activeTab === tab.id 
                    ? `bg-gradient-to-br ${tab.color} text-white border border-white/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]` 
                    : `bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm`
                }`}
                onClick={() => setActiveTab(tab.id as 'resume' | 'email' | 'chat')}
              >
                <div className="flex items-center space-x-4">
                  <div className={`text-3xl p-2 rounded-lg ${activeTab === tab.id ? 'bg-white/20' : 'bg-white/5'}`}>
                    {tab.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg ${activeTab === tab.id ? 'text-white' : 'text-blue-100'}`}>
                      {tab.name}
                    </h3>
                    <p className={`text-sm ${activeTab === tab.id ? 'text-white/80' : 'text-blue-200/70'}`}>
                      {tab.description}
                    </p>
                  </div>
                  
                  {activeTab === tab.id && (
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-1.5">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                
                {/* Animated glow effect */}
                {activeTab === tab.id && (
                  <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 opacity-30 blur-lg -z-10"></div>
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.2)]">
            <div className="p-6 lg:p-8">
              {activeTab === 'resume' && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-blue-100 mb-2">📄 Resume Parser</h3>
                    <p className="text-blue-200/70">Upload your resume to extract and analyze key information</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <ResumeParser />
                  </div>
                </div>
              )}
              
              {activeTab === 'email' && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-blue-100 mb-2">✉️ Email Sender</h3>
                    <p className="text-blue-200/70">Send professional emails with custom content</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <EmailSender />
                  </div>
                </div>
              )}
              
              {activeTab === 'chat' && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-blue-100 mb-2">💬 AI Assistant</h3>
                    <p className="text-blue-200/70">Ask questions about your resume and get intelligent responses</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <ChatInterface />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:shadow-lg hover:-translate-y-0.5 duration-300">
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 mb-4 mx-auto shadow-md">
                <span className="text-lg">🔒</span>
              </div>
              <h4 className="font-bold text-blue-100 mb-2">Secure Processing</h4>
              <p className="text-blue-200/70 text-sm">Your documents are processed securely with enterprise-grade encryption</p>
            </div>
            <div className="text-center p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:shadow-lg hover:-translate-y-0.5 duration-300">
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 mb-4 mx-auto shadow-md">
                <span className="text-lg">⚡</span>
              </div>
              <h4 className="font-bold text-blue-100 mb-2">Lightning Fast</h4>
              <p className="text-blue-200/70 text-sm">Powered by MCP for instant document analysis and processing</p>
            </div>
            <div className="text-center p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:shadow-lg hover:-translate-y-0.5 duration-300">
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-700 mb-4 mx-auto shadow-md">
                <span className="text-lg">🤖</span>
              </div>
              <h4 className="font-bold text-blue-100 mb-2">AI-Powered</h4>
              <p className="text-blue-200/70 text-sm">Advanced AI understands context and provides intelligent insights</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black/20 backdrop-blur-md text-white mt-14 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="p-1.5 rounded-md bg-blue-900/50 shadow-inner">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="font-semibold text-blue-300 text-sm sm:text-base">Model Context Protocol (MCP)</span>
              </div>
              <p className="text-blue-200/70 max-w-lg mx-auto">
                Seamlessly connecting AI assistants with resume parsing and email automation tools
              </p>
              
              {/* Social media icons removed as requested */}
              
              <p className="text-gray-500 text-xs mt-6">
                Built with Next.js, TypeScript, and Tailwind CSS | © {new Date().getFullYear()} MCP Tools
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
