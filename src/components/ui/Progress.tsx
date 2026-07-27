import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 - 100
  label?: string;
  showPercentage?: boolean;
  colorClass?: string;
  heightClass?: string;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showPercentage = true,
  colorClass = 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]',
  heightClass = 'h-2.5',
  animated = true
}) => {
  const percentage = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full space-y-1.5">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between text-xs font-semibold">
          {label && <span className="text-slate-700 font-poppins">{label}</span>}
          {showPercentage && <span className="text-[#4F46E5] font-bold">{percentage}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-100 ${heightClass} rounded-full overflow-hidden p-0.5 border border-slate-200/60`}>
        <div
          className={`${colorClass} ${heightClass} rounded-full transition-all duration-700 ease-out ${
            animated ? 'shadow-xs' : ''
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export interface CircularProgressProps {
  value: number; // 0 - 100
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 120,
  strokeWidth = 10,
  label
}) => {
  const percentage = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="inline-flex flex-col items-center justify-center space-y-2">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100"
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#progressGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            fill="transparent"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-xl sm:text-2xl font-black font-poppins text-slate-900">{percentage}%</span>
        </div>
      </div>
      {label && <span className="text-xs font-bold font-poppins text-slate-600">{label}</span>}
    </div>
  );
};

export interface StepProgressProps {
  steps: string[];
  currentStep: number; // 0-indexed
  onStepClick?: (stepIndex: number) => void;
}

export const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  currentStep,
  onStepClick
}) => {
  return (
    <div className="w-full flex items-center justify-between relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
      <div
        className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] -translate-y-1/2 z-0 transition-all duration-500"
        style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
      />
      {steps.map((step, idx) => {
        const isCompleted = idx < currentStep;
        const isCurrent = idx === currentStep;

        return (
          <div
            key={idx}
            onClick={() => onStepClick && onStepClick(idx)}
            className={`relative z-10 flex flex-col items-center space-y-1 ${
              onStepClick ? 'cursor-pointer' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 font-poppins ${
                isCompleted
                  ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-md'
                  : isCurrent
                  ? 'bg-white border-2 border-[#4F46E5] text-[#4F46E5] ring-4 ring-indigo-100 shadow-md scale-110'
                  : 'bg-slate-100 border border-slate-300 text-slate-400'
              }`}
            >
              {idx + 1}
            </div>
            <span
              className={`text-[10px] font-semibold hidden sm:inline-block ${
                isCurrent ? 'text-[#4F46E5] font-bold' : 'text-slate-500'
              }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
};
