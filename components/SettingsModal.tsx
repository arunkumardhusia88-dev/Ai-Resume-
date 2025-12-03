
import React, { useState, useEffect } from 'react';
import { X, Save, Settings } from 'lucide-react';
import { getAffiliateConfig, saveAffiliateConfig, AffiliateConfig } from '../utils/affiliate';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<AffiliateConfig>({ udemy: '', coursera: '', edx: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfig(getAffiliateConfig());
      setSaved(false);
    }
  }, [isOpen]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAffiliateConfig(config);
    setSaved(true);
    setTimeout(() => {
      onClose();
      setSaved(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[200] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-lg flex items-center text-gray-800">
            <Settings className="w-5 h-5 mr-2 text-gray-600" /> Affiliate Configuration
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <p className="text-sm text-gray-500 mb-4">
            Enter your affiliate IDs below. These will be appended to course recommendations.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Udemy Partner ID / Rakuten ID</label>
            <input
              type="text"
              value={config.udemy}
              onChange={(e) => setConfig({ ...config, udemy: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="e.g. 12345"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Coursera Campaign ID</label>
            <input
              type="text"
              value={config.coursera}
              onChange={(e) => setConfig({ ...config, coursera: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="e.g. your-campaign-id"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">edX Affiliate ID</label>
            <input
              type="text"
              value={config.edx}
              onChange={(e) => setConfig({ ...config, edx: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="e.g. webtechmarketers"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-2.5 px-4 rounded-lg font-medium text-white transition-all flex items-center justify-center ${
              saved ? 'bg-green-600' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {saved ? (
              <>
                <Save className="w-4 h-4 mr-2" /> Saved!
              </>
            ) : (
              'Save Configuration'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
