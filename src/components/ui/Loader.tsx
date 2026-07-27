import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = ''
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return <Loader2 className={`animate-spin text-[#4F46E5] ${sizes[size]} ${className}`} />;
};

export const PulseLoader: React.FC = () => (
  <div className="flex items-center space-x-1.5 py-2">
    <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5] animate-ping" />
    <div className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] animate-ping [animation-delay:0.2s]" />
    <div className="w-2.5 h-2.5 rounded-full bg-[#EC4899] animate-ping [animation-delay:0.4s]" />
  </div>
);

export const Skeleton: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => (
  <div className={`bg-slate-200/80 animate-pulse rounded-2xl ${className}`} />
);

export const PageLoader: React.FC<{ label?: string }> = ({ label = 'Loading CareerPilot Engine...' }) => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center glassmorphism space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#4F46E5] via-[#7C3AED] to-[#EC4899] p-0.5 shadow-xl animate-bounce">
      <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
        <Sparkles className="w-6 h-6 text-[#4F46E5] animate-spin" />
      </div>
    </div>
    <p className="text-xs font-bold text-slate-700 font-poppins tracking-tight animate-pulse">{label}</p>
  </div>
);
