import React from 'react';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white py-8 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-[#4F46E5]/10 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5]" />
          </div>
          <span className="font-bold text-slate-900">CareerPilot AI</span>
          <span className="text-slate-300">•</span>
          <span>AI Career Engine for Students, Graduates & Pivoters</span>
        </div>

        <div className="flex items-center space-x-6 text-[11px]">
          <span className="flex items-center space-x-1.5 text-emerald-600 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Gemini 2.5 Flash Active</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-400">Built with React, Express & Tailwind CSS</span>
        </div>

      </div>
    </footer>
  );
};
