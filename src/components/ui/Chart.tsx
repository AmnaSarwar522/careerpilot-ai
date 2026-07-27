import React, { useState } from 'react';

export interface BarChartData {
  label: string;
  value: number;
  color?: string;
  formatValue?: (val: number) => string;
}

export const BarChart: React.FC<{
  data: BarChartData[];
  height?: number;
  title?: string;
}> = ({ data, height = 200, title }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="w-full space-y-3">
      {title && <h4 className="text-xs font-bold text-slate-800 font-poppins">{title}</h4>}
      <div className="flex items-end justify-between space-x-2 pt-4" style={{ height }}>
        {data.map((item, idx) => {
          const barHeightPercent = (item.value / maxValue) * 100;
          const isHovered = activeIdx === idx;

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              <div className="text-[10px] font-bold text-slate-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.formatValue ? item.formatValue(item.value) : item.value}
              </div>
              <div className="w-full bg-slate-100 rounded-2xl overflow-hidden p-0.5 border border-slate-200/60 flex items-end h-full">
                <div
                  className={`w-full rounded-xl transition-all duration-500 ${
                    item.color || 'bg-gradient-to-t from-[#4F46E5] to-[#7C3AED]'
                  } ${isHovered ? 'brightness-110 shadow-lg scale-105' : ''}`}
                  style={{ height: `${barHeightPercent}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-slate-500 mt-2 truncate w-full text-center font-sans">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface DonutChartSegment {
  label: string;
  value: number;
  color: string;
}

export const DonutChart: React.FC<{
  segments: DonutChartSegment[];
  size?: number;
  centerTitle?: string;
  centerSubtitle?: string;
}> = ({ segments, size = 160, centerTitle, centerSubtitle }) => {
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  let accumAngle = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {segments.map((seg, idx) => {
            const percentage = seg.value / total;
            const strokeDasharray = `${percentage * 283} 283`;
            const strokeDashoffset = -accumAngle * 283;
            accumAngle += percentage;

            return (
              <circle
                key={idx}
                cx="50"
                cy="50"
                r="45"
                fill="transparent"
                stroke={seg.color}
                strokeWidth="10"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-700 ease-out hover:opacity-80 cursor-pointer"
              />
            );
          })}
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          {centerTitle && <span className="text-base font-black text-slate-900 font-poppins">{centerTitle}</span>}
          {centerSubtitle && <span className="text-[10px] font-semibold text-slate-500">{centerSubtitle}</span>}
        </div>
      </div>

      <div className="space-y-2">
        {segments.map((s, i) => (
          <div key={i} className="flex items-center space-x-2 text-xs">
            <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
            <span className="font-medium text-slate-700">{s.label}:</span>
            <span className="font-bold text-slate-900">{Math.round((s.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
