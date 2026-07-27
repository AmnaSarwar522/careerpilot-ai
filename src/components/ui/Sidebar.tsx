import React, { useState } from 'react';
import { LucideIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  badgeColor?: string;
}

export interface SidebarProps {
  items: SidebarNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  title?: string;
  subtitle?: string;
  footerContent?: React.ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  activeId,
  onSelect,
  title = 'CareerPilot',
  subtitle = 'AI Co-Pilot',
  footerContent
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`glassmorphism border-r border-slate-200/80 flex flex-col justify-between transition-all duration-300 h-screen sticky top-0 z-30 p-4 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="space-y-6">
        {/* Header Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer overflow-hidden" onClick={() => onSelect(items[0]?.id)}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#4F46E5] via-[#7C3AED] to-[#EC4899] p-0.5 shadow-md flex-shrink-0 flex items-center justify-center hover-lift">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#4F46E5] animate-float" />
              </div>
            </div>
            {!isCollapsed && (
              <div>
                <span className="font-extrabold text-base tracking-tight font-poppins text-slate-900 block">
                  {title}
                </span>
                <span className="text-[10px] text-slate-500 font-medium">{subtitle}</span>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-semibold transition-all duration-200 btn-ripple ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 hover-lift'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white animate-pulse' : 'text-slate-500'}`} />
                  {!isCollapsed && <span className="font-poppins truncate">{item.label}</span>}
                </div>

                {!isCollapsed && item.badge && (
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                      item.badgeColor || 'bg-indigo-50 text-[#4F46E5] border-indigo-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      {!isCollapsed && footerContent && (
        <div className="pt-4 border-t border-slate-200/80">{footerContent}</div>
      )}
    </aside>
  );
};
