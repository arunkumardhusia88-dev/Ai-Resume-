import React, { useState } from 'react';
import { Upload, Sparkles, FileText, CheckCircle } from 'lucide-react';

interface ResumeInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const ResumeInput: React.FC<ResumeInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length > 50) {
      onAnalyze(text);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in py-10">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          AI Resume Scanner & Career Architect
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get a professional Indian ATS score, result-oriented rewrites, and a personalized career roadmap to reach your salary goals.
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="bg-indigo-600 p-4 text-white text-center font-medium">
          <Sparkles className="inline-block w-5 h-5 mr-2" />
          Powered by Advanced AI for Indian Job Market
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="resume-text" className="block text-sm font-medium text-gray-700 mb-2">
                Paste your resume text here
              </label>
              <textarea
                id="resume-text"
                className="w-full h-64 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-700 text-base"
                placeholder="Copy and paste your full resume content here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={isLoading}
              ></textarea>
              <p className="mt-2 text-xs text-gray-500 text-right">
                {text.length} characters
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || text.length < 50}
              className={`
                w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all shadow-md
                ${isLoading || text.length < 50
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
                }
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing Profile...
                </>
              ) : (
                <>
                  Analyze Resume <Upload className="ml-2 w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">ATS Scoring</h3>
          <p className="text-sm text-gray-600">Get a score out of 100 based on keywords and formatting standards.</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Content Rewrite</h3>
          <p className="text-sm text-gray-600">AI rewrites your summary and bullet points using the STAR method.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">Career Roadmap</h3>
          <p className="text-sm text-gray-600">Set a salary goal and get a step-by-step plan to achieve it.</p>
        </div>
      </div>
    </div>
  );
};