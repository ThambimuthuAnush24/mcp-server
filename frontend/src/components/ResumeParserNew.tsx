"use client";

import React, { useState } from "react";

export default function ResumeParser() {
  const [resumeText, setResumeText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [parsedResume, setParsedResume] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setResumeText("");
      
      // Read file content for text files
      if (selectedFile.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (event) => {
          setResumeText(event.target?.result as string || "");
        };
        reader.readAsText(selectedFile);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setParsedResume("");

    try {
      let content = resumeText;

      // If file is selected and it's a PDF, read it as base64
      if (file && file.type === 'application/pdf') {
        const reader = new FileReader();
        content = await new Promise<string>((resolve, reject) => {
          reader.onload = () => {
            const result = reader.result as string;
            const base64 = result.split(',')[1]; // Remove data:application/pdf;base64, prefix
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      // Call the API
      const response = await fetch('/api/parseResume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText: content }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Error: ${response.statusText}`);
      }

      const data = await response.json();
      setParsedResume(data.result?.content?.[0]?.text || JSON.stringify(data.result, null, 2));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload Section */}
        <div className="relative bg-white/5 backdrop-blur-sm p-6 rounded-lg border-2 border-dashed border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 animate-fadeIn shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg -z-10"></div>
          <div className="text-center">
            <div className="mx-auto h-16 w-16 text-blue-400 bg-blue-500/10 rounded-full flex items-center justify-center mb-2 animate-float">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <label htmlFor="file-upload" className="cursor-pointer">
              <span className="block text-lg font-medium text-blue-100 mb-1">Upload Resume File</span>
              <span className="block text-sm text-blue-200/70">PDF or Text file up to 10MB</span>
            </label>
            <input
              id="file-upload"
              name="file-upload"
              type="file"
              className="sr-only"
              accept=".pdf,.txt,.doc,.docx"
              onChange={handleFileChange}
            />
          </div>
          {file && (
            <div className="mt-4 flex items-center justify-center bg-blue-500/10 py-2 px-4 rounded-full animate-slideInUp">
              <div className="bg-blue-500/20 p-1.5 rounded-full mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-300" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm text-blue-300 font-medium">
                {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </span>
              <button
                type="button"
                className="ml-2 text-red-400 hover:text-red-300 transition-colors bg-red-500/10 rounded-full h-5 w-5 flex items-center justify-center"
                onClick={() => setFile(null)}
                aria-label="Remove file"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Text Input Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 shadow-lg animate-fadeIn delay-100">
          <label htmlFor="resume-text" className="block text-sm font-medium text-blue-100 mb-2">
            Or paste your resume text directly:
          </label>
          <textarea
            id="resume-text"
            value={resumeText}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setResumeText(e.target.value)}
            className="w-full px-4 py-3 text-blue-100 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all resize-none"
            placeholder="Paste your resume content here..."
            rows={8}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || (!resumeText.trim() && !file)}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 animate-fadeIn delay-200 animate-glow"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Parsing Resume...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Parse Resume
            </>
          )}
        </button>
      </form>

      {/* Error Display */}
      {error && (
        <div className="mt-6 bg-red-500/10 backdrop-blur-sm border-l-4 border-red-400 p-4 rounded-r-lg animate-fadeIn">
          <div className="flex">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-red-300 font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Results Display */}
      {parsedResume && (
        <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/20 rounded-lg overflow-hidden shadow-xl animate-slideInUp">
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="text-xl font-semibold flex items-center">
              <svg className="w-6 h-6 mr-2 animate-pulse-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Resume Parsed Successfully!
            </h3>
          </div>
          <div className="p-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 shadow-inner">
              <pre className="whitespace-pre-wrap text-sm text-blue-200 font-mono leading-relaxed overflow-auto max-h-96">
                {parsedResume}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
