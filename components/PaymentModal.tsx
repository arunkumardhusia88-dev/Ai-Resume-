
import React from 'react';
import { Lock, CheckCircle, ShieldCheck } from 'lucide-react';

interface PaymentModalProps {
  onPay: () => void;
  isLoading: boolean;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ onPay, isLoading }) => {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-indigo-100">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center text-white">
          <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-md">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold">Unlock Pro Report</h2>
          <p className="text-indigo-100 text-sm mt-1">Get your full AI Career Architecture</p>
        </div>
        
        <div className="p-8">
          <div className="space-y-4 mb-8">
             <div className="flex items-center text-gray-700">
               <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
               <span className="text-sm font-medium">Detailed ATS Score & Fixes</span>
             </div>
             <div className="flex items-center text-gray-700">
               <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
               <span className="text-sm font-medium">AI Rewritten Summary & Experience</span>
             </div>
             <div className="flex items-center text-gray-700">
               <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
               <span className="text-sm font-medium">Personalized Career Roadmap</span>
             </div>
             <div className="flex items-center text-gray-700">
               <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
               <span className="text-sm font-medium">Downloadable PDF Report</span>
             </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex justify-between items-center mb-6 border border-gray-100">
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Total Amount</p>
              <p className="text-sm text-gray-400">One-time payment</p>
            </div>
            <div className="text-2xl font-bold text-gray-900">₹49.00</div>
          </div>

          <button
            onClick={onPay}
            disabled={isLoading}
            className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg flex items-center justify-center"
          >
            {isLoading ? 'Processing...' : 'Pay ₹49 & Unlock'}
          </button>
          
          <div className="mt-4 flex items-center justify-center text-xs text-gray-400">
            <ShieldCheck className="w-3 h-3 mr-1" />
            Secured by Razorpay
          </div>
        </div>
      </div>
    </div>
  );
};
