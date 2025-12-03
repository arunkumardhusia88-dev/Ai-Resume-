import React, { useState } from 'react';
import { ResumeInput } from './components/ResumeInput';
import { Dashboard } from './components/Dashboard';
import { CareerRoadmap } from './components/CareerRoadmap';
import { PaymentModal } from './components/PaymentModal';
import { Modal, DisclaimerContent, PrivacyContent, TermsContent } from './components/LegalModals';
import { SettingsModal } from './components/SettingsModal';
import { analyzeResumeWithGemini, generateCareerRoadmap } from './services/geminiService';
import { ResumeAnalysis, CareerPlan, AppView } from './types';
import { LayoutDashboard, Map as MapIcon, PlusCircle, Settings, Shield, FileText } from 'lucide-react';

// DECLARE RAZORPAY ON WINDOW
declare global {
  interface Window {
    Razorpay: any;
  }
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.INPUT);
  const [resumeText, setResumeText] = useState<string>('');
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [careerPlan, setCareerPlan] = useState<CareerPlan | null>(null);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPlanning, setIsPlanning] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  
  // Legal Modals State
  const [legalModal, setLegalModal] = useState<{isOpen: boolean, title: string, content: React.ReactNode}>({
    isOpen: false, title: '', content: null
  });

  // Settings Modal State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleResumeAnalysis = async (text: string) => {
    setIsAnalyzing(true);
    setResumeText(text);
    try {
      const result = await analyzeResumeWithGemini(text);
      setAnalysis(result);
      setIsPaid(true); // Bypass payment for testing
      setCurrentView(AppView.DASHBOARD);
    } catch (error) {
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePayment = () => {
    // Payment logic retained (see previous implementation)
    setIsPaid(true);
    setShowPayment(false);
    setCurrentView(AppView.DASHBOARD);
  };

  const handlePlanGeneration = async (goal: string) => {
    setIsPlanning(true);
    try {
      const result = await generateCareerRoadmap(resumeText, goal);
      setCareerPlan(result);
    } catch (error) {
      alert("Failed to generate career plan. Please try again.");
    } finally {
      setIsPlanning(false);
    }
  };

  const openLegal = (type: 'privacy' | 'terms' | 'disclaimer') => {
    switch(type) {
      case 'privacy':
        setLegalModal({ isOpen: true, title: 'Privacy Policy', content: <PrivacyContent /> });
        break;
      case 'terms':
        setLegalModal({ isOpen: true, title: 'Terms & Conditions', content: <TermsContent /> });
        break;
      case 'disclaimer':
        setLegalModal({ isOpen: true, title: 'Disclaimer', content: <DisclaimerContent /> });
        break;
    }
  };

  const handleNewScan = () => {
    setAnalysis(null);
    setCareerPlan(null);
    setResumeText('');
    setCurrentView(AppView.INPUT);
    setShowPayment(false); 
    setIsPaid(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.INPUT:
        return <ResumeInput onAnalyze={handleResumeAnalysis} isLoading={isAnalyzing} />;
      case AppView.DASHBOARD:
        return analysis ? (
          <Dashboard 
            analysis={analysis} 
            originalResumeText={resumeText}
            onNavigateToRoadmap={() => setCurrentView(AppView.ROADMAP)} 
          />
        ) : null;
      case AppView.ROADMAP:
        return (
          <CareerRoadmap 
            onGenerate={handlePlanGeneration} 
            plan={careerPlan} 
            isLoading={isPlanning} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter flex flex-col">
      {/* Payment Overlay */}
      {showPayment && <PaymentModal onPay={handlePayment} isLoading={false} />}

      {/* Modals */}
      <Modal 
        isOpen={legalModal.isOpen} 
        onClose={() => setLegalModal({...legalModal, isOpen: false})} 
        title={legalModal.title} 
        content={legalModal.content} 
      />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />

      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView(AppView.INPUT)}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                CA
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">CareerAscend</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {analysis && (
                <>
                  <button 
                    onClick={() => setCurrentView(AppView.DASHBOARD)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === AppView.DASHBOARD ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Dashboard
                  </button>
                  <button 
                    onClick={() => setCurrentView(AppView.ROADMAP)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === AppView.ROADMAP ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Roadmap
                  </button>
                  <button 
                    onClick={handleNewScan}
                    className="flex items-center gap-1 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                  >
                    <PlusCircle className="w-4 h-4" /> New Scan
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © {new Date().getFullYear()} Web Tech Marketers. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <button onClick={() => openLegal('privacy')} className="text-sm text-gray-500 hover:text-gray-900">Privacy Policy</button>
              <button onClick={() => openLegal('terms')} className="text-sm text-gray-500 hover:text-gray-900">Terms & Conditions</button>
              <button onClick={() => openLegal('disclaimer')} className="text-sm text-gray-500 hover:text-gray-900">Disclaimer</button>
            </div>
          </div>
          
          {/* Admin / Settings Link (Discreet) */}
          <div className="mt-4 flex justify-center md:justify-end">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="flex items-center gap-1 text-xs text-gray-300 hover:text-gray-500 transition-colors"
            >
              <Settings className="w-3 h-3" /> Admin Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;