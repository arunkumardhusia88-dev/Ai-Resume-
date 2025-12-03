
import React, { useState } from 'react';
import { CareerPlan } from '../types';
import { Target, Map, BookOpen, ChevronRight, TrendingUp } from 'lucide-react';
import { RadialProgress } from './RadialProgress';
import { getAffiliateLink } from '../utils/affiliate';

interface CareerRoadmapProps {
  onGenerate: (goal: string) => void;
  plan: CareerPlan | null;
  isLoading: boolean;
}

export const CareerRoadmap: React.FC<CareerRoadmapProps> = ({ onGenerate, plan, isLoading }) => {
  const [goalInput, setGoalInput] = useState('');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (goalInput.trim()) {
      onGenerate(goalInput);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 animate-fade-in pb-20">
      {/* Input Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-8 no-print">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
          <Target className="w-7 h-7 text-indigo-600 mr-2" /> Set Your Career Goal
        </h2>
        <p className="text-gray-600 mb-6">
          Tell us where you want to go (e.g., "Senior Backend Engineer at a FAANG company" or "20 LPA Salary in 2 years").
        </p>

        <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            className="flex-1 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
            placeholder="Ex: Product Manager with 25LPA package..."
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !goalInput}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[180px]"
          >
            {isLoading ? 'Generating Plan...' : 'Generate Plan'}
          </button>
        </form>
      </div>

      {plan && (
        <div id="roadmap-content" className="space-y-8 animate-slide-up">
          {/* Plan Overview */}
          <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl grid md:grid-cols-3 gap-8 items-center">
            <div className="col-span-2">
               <div className="flex items-center gap-2 mb-2 text-indigo-300 font-semibold text-sm uppercase tracking-wider">
                 <TrendingUp className="w-4 h-4" /> Goal Analysis
               </div>
               <h3 className="text-3xl font-bold mb-4">{plan.goal}</h3>
               <p className="text-indigo-100 leading-relaxed text-sm opacity-90">
                 {plan.strategyGuide.substring(0, 250)}...
               </p>
            </div>
            <div className="flex flex-col items-center justify-center border-l border-indigo-700 pl-8">
              <RadialProgress value={plan.feasibilityScore} color="text-teal-400" size={100} strokeWidth={8} />
              <span className="mt-2 text-sm font-medium text-indigo-300">Feasibility Score</span>
            </div>
          </div>

          {/* Timeline / Roadmap */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <Map className="w-6 h-6 mr-2 text-indigo-600" /> Strategic Roadmap
            </h3>
            
            <div className="relative border-l-2 border-indigo-100 ml-4 space-y-8 pl-8 pb-4">
              {plan.roadmap.map((step, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-[41px] bg-indigo-600 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-200 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                      <h4 className="text-lg font-bold text-gray-900">{step.title}</h4>
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wide mt-2 md:mt-0 w-fit">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.skillsToAcquire.map((skill, i) => (
                        <span key={i} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-1 rounded-md font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-indigo-600" /> Recommended Learning
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plan.recommendedCourses.map((course, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">{course.platform}</span>
                    <h4 className="font-bold text-gray-900 mb-3">{course.courseName}</h4>
                    <p className="text-sm text-gray-600 mb-4">{course.relevance}</p>
                  </div>
                  <a href={getAffiliateLink(course.courseName, course.platform)} target="_blank" rel="noreferrer" className="text-indigo-600 font-semibold text-sm hover:underline flex items-center">
                    Find Course <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
