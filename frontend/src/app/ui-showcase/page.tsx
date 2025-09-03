"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function UIShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [rangeValue, setRangeValue] = useState(50);
  const [isLoading, setIsLoading] = useState(false);

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-3 md:p-5">
      <header className="mb-4 text-center">
        <h1 className="text-2xl font-bold gradient-text mb-1">UI Component Showcase</h1>
        <p className="text-blue-300 text-xs max-w-xl mx-auto">
          A comprehensive library of all UI components and styles used in the application
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {/* Typography Section */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in">
          <h2 className="text-lg font-bold mb-2 text-blue-400">Typography</h2>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold">Heading 1</h1>
            <h2 className="text-lg font-semibold">Heading 2</h2>
            <h3 className="text-base font-medium">Heading 3</h3>
            <h4 className="text-sm font-medium">Heading 4</h4>
            <p className="text-xs">Regular paragraph</p>
            <p className="text-xs text-blue-300">Small text in blue</p>
            <p className="gradient-text text-xs font-bold">Gradient Text</p>
            <p className="italic text-[10px]">Italic text style</p>
            <p className="underline text-[10px]">Underlined text</p>
            <div className="flex space-x-1">
              <span className="px-1 text-[10px] bg-blue-500 rounded">Label</span>
              <span className="px-1 text-[10px] bg-green-500 rounded">Tag</span>
            </div>
          </div>
        </section>

        {/* Buttons Section */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-purple animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h2 className="text-lg font-bold mb-2 text-purple-400">Buttons</h2>
          <div className="grid grid-cols-2 gap-1.5">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 text-xs rounded transition">
              Primary
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-2 py-1 text-xs rounded transition">
              Secondary
            </button>
            <button className="border border-green-500 text-green-500 hover:bg-green-500 hover:text-white px-2 py-1 text-xs rounded transition">
              Outline
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 text-xs rounded transition">
              Danger
            </button>
            <button className="bg-gray-700 hover:bg-gray-800 text-white px-2 py-1 text-xs rounded transition" disabled>
              Disabled
            </button>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-2 py-1 text-xs rounded hover:from-blue-600 hover:to-purple-700 transition">
              Gradient
            </button>
            <button className="animate-float bg-indigo-600 text-white px-2 py-1 text-xs rounded">
              Floating
            </button>
            <button className="animate-glow bg-blue-600 text-white px-2 py-1 text-xs rounded">
              Glowing
            </button>
            <button onClick={simulateLoading} className="bg-teal-600 text-white px-2 py-1 text-xs rounded flex items-center justify-center">
              {isLoading ? (
                <>
                  <div className="loading-spinner h-2 w-2 mr-1"></div>
                  <span className="text-[10px]">Loading...</span>
                </>
              ) : <span className="text-[10px]">Click to Load</span>}
            </button>
            <button onClick={() => setIsModalOpen(true)} className="bg-amber-600 text-white px-2 py-1 text-xs rounded">
              Open Modal
            </button>
          </div>
        </section>

        {/* Form Elements */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-green animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-lg font-bold mb-2 text-green-400">Form Elements</h2>
          <form className="space-y-2">
            <div>
              <label className="block text-[10px] text-blue-300 mb-0.5">Text Input</label>
              <input type="text" placeholder="Enter text here" className="w-full px-2 py-1 text-xs rounded focus-ring" />
            </div>
            <div>
              <label className="block text-[10px] text-blue-300 mb-0.5">Password</label>
              <input type="password" placeholder="Enter password" className="w-full px-2 py-1 text-xs rounded focus-ring" />
            </div>
            <div>
              <label className="block text-[10px] text-blue-300 mb-0.5">Textarea</label>
              <textarea placeholder="Enter longer text here" rows={2} className="w-full px-2 py-1 text-xs rounded focus-ring"></textarea>
            </div>
            <div>
              <label className="block text-[10px] text-blue-300 mb-0.5">Select</label>
              <select className="w-full px-2 py-1 text-xs rounded focus-ring">
                <option>Option 1</option>
                <option>Option 2</option>
                <option>Option 3</option>
              </select>
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="check1" className="mr-1 h-2.5 w-2.5 focus-ring" />
              <label htmlFor="check1" className="text-[10px]">Checkbox option</label>
            </div>
            <div className="flex space-x-3">
              <div className="flex items-center">
                <input type="radio" id="radio1" name="radiogroup" className="mr-1 h-2.5 w-2.5 focus-ring" />
                <label htmlFor="radio1" className="text-[10px]">Option 1</label>
              </div>
              <div className="flex items-center">
                <input type="radio" id="radio2" name="radiogroup" className="mr-1 h-2.5 w-2.5 focus-ring" />
                <label htmlFor="radio2" className="text-[10px]">Option 2</label>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-blue-300 mb-0.5">Range ({rangeValue})</label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={rangeValue} 
                onChange={(e) => setRangeValue(parseInt(e.target.value))} 
                className="w-full h-1 focus-ring" 
              />
            </div>
          </form>
        </section>

        {/* Cards Section */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Cards</h2>
          <div className="space-y-2">
            <div className="bg-slate-700 p-2 rounded hover:shadow-colored transition">
              <h3 className="font-bold text-xs mb-0.5">Basic Card</h3>
              <p className="text-blue-300 text-[10px]">This is a simple card with some content inside it.</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-2 rounded border border-blue-500/30 hover:shadow-colored transition">
              <h3 className="font-bold text-xs mb-0.5 text-blue-300">Gradient Card</h3>
              <p className="text-gray-300 text-[10px]">A card with gradient background and border.</p>
              <div className="mt-1.5 flex justify-end">
                <button className="text-[10px] text-blue-400 hover:text-blue-300">Learn more →</button>
              </div>
            </div>
            
            <div className="bg-slate-700 p-2 rounded animate-float shadow-colored">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-xs mb-0.5">Floating Card</h3>
                  <p className="text-blue-300 text-[10px]">This card has a float animation.</p>
                </div>
                <span className="bg-blue-500 text-[10px] px-1 py-0.5 rounded-full text-[8px]">New</span>
              </div>
              <div className="mt-1.5 flex space-x-1.5">
                <button className="text-[8px] bg-blue-600 px-1 py-0.5 rounded">Action</button>
                <button className="text-[8px] bg-gray-600 px-1 py-0.5 rounded">Cancel</button>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts and Notifications */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Alerts & Notifications</h2>
          <div className="space-y-2">
            <div className="bg-blue-500/20 border-l-2 border-blue-500 p-1.5 rounded-r-md">
              <div className="flex">
                <svg className="h-3 w-3 text-blue-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-bold text-[10px] text-blue-300">Information</p>
                  <p className="text-[8px] text-blue-200">This is an information message.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-green-500/20 border-l-2 border-green-500 p-1.5 rounded-r-md">
              <div className="flex">
                <svg className="h-3 w-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-bold text-[10px] text-green-300">Success</p>
                  <p className="text-[8px] text-green-200">Operation completed successfully.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-500/20 border-l-2 border-yellow-500 p-1.5 rounded-r-md">
              <div className="flex">
                <svg className="h-3 w-3 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-bold text-[10px] text-yellow-300">Warning</p>
                  <p className="text-[8px] text-yellow-200">Proceed with caution.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-red-500/20 border-l-2 border-red-500 p-1.5 rounded-r-md">
              <div className="flex">
                <svg className="h-3 w-3 text-red-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-bold text-[10px] text-red-300">Error</p>
                  <p className="text-[8px] text-red-200">An error has occurred.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-500/20 p-1.5 rounded animate-fade-in shadow-purple flex justify-between">
              <div className="flex">
                <svg className="h-3 w-3 text-purple-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
                <p className="text-[8px] text-purple-300">New notification received</p>
              </div>
              <button className="text-[10px] text-purple-400 hover:text-purple-300">×</button>
            </div>
          </div>
        </section>

        {/* Navigation Elements */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Navigation</h2>
          
          {/* Tabs */}
          <div className="mb-3">
            <h3 className="text-xs font-semibold mb-1 text-blue-300">Tabs</h3>
            <div className="border-b border-slate-700">
              <div className="flex">
                {["Tab 1", "Tab 2", "Tab 3"].map((tab, index) => (
                  <button
                    key={index}
                    className={`py-0.5 px-2 text-[10px] focus:outline-none ${
                      activeTab === index 
                        ? "border-b-2 border-blue-500 text-blue-400" 
                        : "text-gray-400 hover:text-blue-300"
                    }`}
                    onClick={() => setActiveTab(index)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-1.5 bg-slate-700 rounded-b-md text-[10px]">
              {activeTab === 0 && <p>Content for tab 1</p>}
              {activeTab === 1 && <p>Content for tab 2</p>}
              {activeTab === 2 && <p>Content for tab 3</p>}
            </div>
          </div>
          
          {/* Breadcrumbs */}
          <div className="mb-3">
            <h3 className="text-xs font-semibold mb-1 text-blue-300">Breadcrumbs</h3>
            <div className="flex items-center text-[10px]">
              <Link href="#" className="text-blue-400 hover:text-blue-300">Home</Link>
              <svg className="h-2 w-2 mx-0.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <Link href="#" className="text-blue-400 hover:text-blue-300">Category</Link>
              <svg className="h-2 w-2 mx-0.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-300">Current Page</span>
            </div>
          </div>
          
          {/* Dropdown */}
          <div className="mb-3 relative">
            <h3 className="text-xs font-semibold mb-1 text-blue-300">Dropdown</h3>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="bg-slate-700 px-2 py-1 text-[10px] rounded flex items-center justify-between w-full"
            >
              <span>Select an option</span>
              <svg className={`h-3 w-3 transition-transform ${isDropdownOpen ? 'transform rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute mt-1 w-full bg-slate-700 rounded shadow-lg z-10 animate-slide-up">
                <ul className="py-0.5 text-[10px]">
                  {["Option 1", "Option 2", "Option 3"].map((option, index) => (
                    <li key={index}>
                      <button 
                        className="block w-full text-left px-2 py-0.5 hover:bg-slate-600"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          <div>
            <h3 className="text-xs font-semibold mb-1 text-blue-300">Pagination</h3>
            <div className="flex justify-center space-x-0.5">
              <button className="px-1.5 py-0.5 rounded bg-slate-700 hover:bg-slate-600">
                <svg className="h-2 w-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button 
                  key={page} 
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    page === 3 
                      ? "bg-blue-600 text-white" 
                      : "bg-slate-700 hover:bg-slate-600"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="px-1.5 py-0.5 rounded bg-slate-700 hover:bg-slate-600">
                <svg className="h-2 w-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* Loading States */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Loading States</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Spinners</h3>
              <div className="flex space-x-2">
                <div className="loading-spinner h-3 w-3"></div>
                <div className="loading-spinner h-4 w-4"></div>
                <div className="loading-spinner h-5 w-5"></div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Loading Text</h3>
              <p className="loading-dots text-[10px]">Loading</p>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Skeleton Loading</h3>
              <div className="space-y-0.5">
                <div className="h-1.5 bg-slate-600 rounded animate-pulse w-3/4"></div>
                <div className="h-1.5 bg-slate-600 rounded animate-pulse"></div>
                <div className="h-1.5 bg-slate-600 rounded animate-pulse w-5/6"></div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Progress Bar</h3>
              <div className="bg-slate-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" style={{ width: `${rangeValue}%` }}></div>
              </div>
              <p className="text-right text-[10px] mt-0.5">{rangeValue}%</p>
            </div>
          </div>
        </section>

        {/* Badges and Tags */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.7s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Badges & Tags</h2>
          <div className="space-y-2">
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Status Badges</h3>
              <div className="flex flex-wrap gap-1">
                <span className="px-1 py-0.5 bg-green-500 text-white text-[8px] rounded-full">Active</span>
                <span className="px-1 py-0.5 bg-yellow-500 text-white text-[8px] rounded-full">Pending</span>
                <span className="px-1 py-0.5 bg-red-500 text-white text-[8px] rounded-full">Failed</span>
                <span className="px-1 py-0.5 bg-blue-500 text-white text-[8px] rounded-full">Processing</span>
                <span className="px-1 py-0.5 bg-gray-500 text-white text-[8px] rounded-full">Inactive</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Notification Badges</h3>
              <div className="flex space-x-2">
                <div className="relative">
                  <button className="p-1 bg-slate-700 rounded-full">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                  </button>
                  <span className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 bg-red-500 text-white text-[6px] rounded-full h-2.5 w-2.5 flex items-center justify-center">
                    3
                  </span>
                </div>
                
                <div className="relative">
                  <button className="p-1 bg-slate-700 rounded-full">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </button>
                  <span className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 bg-blue-500 text-white text-[6px] rounded-full h-2.5 w-2.5 flex items-center justify-center">
                    7
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Tags</h3>
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 py-0.5 bg-slate-700 text-blue-300 text-[8px] rounded flex items-center">
                  React
                  <button className="ml-0.5 text-blue-300 hover:text-blue-100">×</button>
                </span>
                <span className="px-1.5 py-0.5 bg-slate-700 text-purple-300 text-[8px] rounded flex items-center">
                  TypeScript
                  <button className="ml-0.5 text-purple-300 hover:text-purple-100">×</button>
                </span>
                <span className="px-1.5 py-0.5 bg-slate-700 text-green-300 text-[8px] rounded flex items-center">
                  Node.js
                  <button className="ml-0.5 text-green-300 hover:text-green-100">×</button>
                </span>
                <span className="px-1.5 py-0.5 bg-slate-700 text-yellow-300 text-[8px] rounded flex items-center">
                  JavaScript
                  <button className="ml-0.5 text-yellow-300 hover:text-yellow-100">×</button>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tooltips and Popovers */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Tooltips & Popovers</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Tooltips</h3>
              <div className="flex space-x-3">
                <div className="relative group">
                  <button className="px-1.5 py-0.5 text-[10px] bg-slate-700 rounded">Hover Me</button>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-0.5 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black text-white text-[8px] rounded p-0.5 pointer-events-none whitespace-nowrap">
                    Tooltip top
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-1 border-transparent border-t-black"></div>
                  </div>
                </div>
                
                <div className="relative group">
                  <button className="px-1.5 py-0.5 text-[10px] bg-slate-700 rounded">Info</button>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 translate-y-0.5 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black text-white text-[8px] rounded p-0.5 pointer-events-none whitespace-nowrap">
                    Tooltip bottom
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-1 border-transparent border-b-black"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Popovers</h3>
              <div className="relative inline-block">
                <button className="px-1.5 py-0.5 text-[10px] bg-purple-600 text-white rounded">Click for Info</button>
                <div className="absolute z-10 w-36 max-w-xs bg-slate-700 rounded shadow-lg p-1.5 mt-0.5">
                  <h4 className="font-bold text-[10px] text-purple-300 mb-0.5">Popover Title</h4>
                  <p className="text-[8px]">This is a popover with more detailed information that wouldn't fit in a tooltip.</p>
                  <div className="mt-0.5 pt-0.5 border-t border-slate-600 flex justify-end">
                    <button className="text-[8px] text-purple-300 hover:text-purple-200">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Avatars and User Info */}
        <section className="bg-slate-800 p-3 rounded-lg shadow-colored animate-fade-in" style={{ animationDelay: "0.9s" }}>
          <h2 className="text-lg font-bold mb-2 text-blue-400">Avatars & User Info</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">Avatar Sizes</h3>
              <div className="flex items-center space-x-2">
                <div className="h-4 w-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">
                  S
                </div>
                <div className="h-5 w-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                  M
                </div>
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                  L
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">User Cards</h3>
              <div className="bg-slate-700 p-2 rounded">
                <div className="flex items-center">
                  <div className="h-5 w-5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold mr-1.5">
                    JD
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px]">John Doe</h4>
                    <p className="text-[8px] text-blue-300">Software Engineer</p>
                  </div>
                </div>
                <div className="mt-1 pt-1 border-t border-slate-600">
                  <div className="flex space-x-1.5">
                    <button className="text-[8px] bg-blue-600 px-1.5 py-0.5 rounded">Follow</button>
                    <button className="text-[8px] bg-slate-600 px-1.5 py-0.5 rounded">Message</button>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold mb-1 text-blue-300">User List</h3>
              <ul className="bg-slate-700 rounded divide-y divide-slate-600">
                {["Alice Smith", "Bob Johnson", "Carol Williams"].map((user, index) => (
                  <li key={index} className="p-1.5 flex items-center">
                    <div className={`h-4 w-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold mr-1.5 ${
                      index === 0 ? "bg-blue-500" : index === 1 ? "bg-purple-500" : "bg-green-500"
                    }`}>
                      {user.charAt(0)}
                    </div>
                    <span className="text-[10px]">{user}</span>
                    <div className="ml-auto">
                      <span className={`px-1 py-0 text-[6px] rounded-full ${
                        index === 0 ? "bg-green-500" : index === 1 ? "bg-yellow-500" : "bg-gray-500"
                      }`}>
                        {index === 0 ? "Online" : index === 1 ? "Away" : "Offline"}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded p-3 w-full max-w-[200px] mx-2 animate-fade-in">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-bold text-blue-400">Modal Title</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mb-3 text-[10px]">This is a modal dialog. You can include any content here including forms, lists, or other UI components.</p>
            <div className="flex justify-end space-x-1.5">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-2 py-0.5 text-[10px] bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-2 py-0.5 text-[10px] bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
