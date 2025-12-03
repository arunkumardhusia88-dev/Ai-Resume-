import React from 'react';
import { LayoutDashboard, Map as MapIcon, PlusCircle, Settings, FileText, Shield, FileCheck, AlertCircle, Menu, X } from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  onNewScan: () => void;
  onOpenSettings: () => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'disclaimer') => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  hasAnalysis: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  setCurrentView, 
  onNewScan, 
  onOpenSettings,
  onOpenLegal,
  isOpen,
  setIsOpen,
  hasAnalysis
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-gray-300 transform transition-transform duration-300 ease-in-out flex flex-col h-full border-r border-gray-800
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Header / Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
              CA
            </div>
            <span className="font-bold text-lg text-white tracking-tight">CareerAscend</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="md:hidden text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Action */}
        <div className="px-4 mb-6">
          <button 
            onClick={() => {
              onNewScan();
              if (window.innerWidth < 768) setIsOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-indigo-500/25 group"
          >
            <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span>New Resume Scan</span>
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          {hasAnalysis ? (
            <>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4 px-2">Analysis Results</div>
              
              <button
                onClick={() => {
                  setCurrentView(AppView.DASHBOARD);
                  if (window.innerWidth < 768) setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === AppView.DASHBOARD 
                    ? 'bg-gray-800 text-white shadow-sm' 
                    : 'hover:bg-gray-800/50 hover:text-white'
                }`}
              >
                <LayoutDashboard className={`w-5 h-5 ${currentView === AppView.DASHBOARD ? 'text-indigo-400' : ''}`} />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => {
                  setCurrentView(AppView.ROADMAP);
                  if (window.innerWidth < 768) setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === AppView.ROADMAP 
                    ? 'bg-gray-800 text-white shadow-sm' 
                    : 'hover:bg-gray-800/50 hover:text-white'
                }`}
              >
                <MapIcon className={`w-5 h-5 ${currentView === AppView.ROADMAP ? 'text-indigo-400' : ''}`} />
                <span>Career Roadmap</span>
              </button>
            </>
          ) : (
            <div className="mt-10 px-4 text-center">
              <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-gray-600" />
              </div>
              <p className="text-sm text-gray-500">Scan a resume to unlock the dashboard and roadmap tools.</p>
            </div>
          )}
        </div>

        {/* Footer / Settings */}
        <div className="p-4 border-t border-gray-800 space-y-1">
          <button 
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Affiliate Settings</span>
          </button>
          
          <div className="pt-2 mt-2 border-t border-gray-800 grid grid-cols-3 gap-1">
            <button onClick={() => onOpenLegal('privacy')} className="flex flex-col items-center p-2 rounded hover:bg-gray-800 text-xs text-gray-500 hover:text-gray-300">
               <Shield className="w-3 h-3 mb-1" /> Privacy
            </button>
            <button onClick={() => onOpenLegal('terms')} className="flex flex-col items-center p-2 rounded hover:bg-gray-800 text-xs text-gray-500 hover:text-gray-300">
               <FileCheck className="w-3 h-3 mb-1" /> Terms
            </button>
            <button onClick={() => onOpenLegal('disclaimer')} className="flex flex-col items-center p-2 rounded hover:bg-gray-800 text-xs text-gray-500 hover:text-gray-300">
               <AlertCircle className="w-3 h-3 mb-1" /> Info
            </button>
          </div>
          
          <div className="text-center mt-4 text-[10px] text-gray-600">
            © {new Date().getFullYear()} Web Tech Marketers
          </div>
        </div>
      </div>
    </>
  );
};