import React from 'react';
import { Compass, ArrowLeft, Home, Search, Sparkles } from 'lucide-react';

interface NotFoundViewProps {
  onGoHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onGoHome }) => {
  return (
    <div className="max-w-md mx-auto py-20 text-center space-y-6 animate-scaleUp">
      
      <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto shadow-2xl">
        <Compass className="w-10 h-10 animate-pulse" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">404 — Page Not Found</span>
        <h1 className="text-3xl font-black text-white">Lost Your Flight Path?</h1>
        <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
          The career view or route you requested does not exist or has been moved. Return to your command center.
        </p>
      </div>

      <div className="pt-4">
        <button
          onClick={onGoHome}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-indigo-600/30 transition inline-flex items-center space-x-2"
        >
          <Home className="w-4 h-4" />
          <span>Return to Career Dashboard</span>
        </button>
      </div>

    </div>
  );
};
