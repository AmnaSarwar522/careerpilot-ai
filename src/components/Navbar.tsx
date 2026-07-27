import React, { useState } from 'react';
import { 
  Compass, 
  FileText, 
  Mic, 
  MapPin, 
  DollarSign, 
  MessageSquare, 
  BookmarkCheck, 
  Sparkles,
  User,
  Zap,
  TrendingUp,
  Mail,
  Target,
  BookOpen,
  Sliders,
  ChevronDown,
  Globe,
  LogIn,
  AlertOctagon
} from 'lucide-react';
import { UserCareerProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserCareerProfile;
  onOpenProfile: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenProfile,
  isLoggedIn = true,
  onLogout,
}) => {
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);

  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Compass },
    { id: 'coach', label: 'AI Career Chat', icon: MessageSquare, badge: 'Live AI' },
    { id: 'resume', label: 'Resume Analyzer', icon: FileText, badge: 'ATS' },
    { id: 'cover-letter', label: 'Cover Letter', icon: Mail },
    { id: 'skill-gap', label: 'Skill Gap', icon: Target },
    { id: 'interview', label: 'Interview Prep', icon: Mic },
    { id: 'study-planner', label: 'Study Planner', icon: BookOpen },
  ];

  const secondaryNavItems = [
    { id: 'roadmap', label: 'Career Roadmap', icon: MapPin },
    { id: 'salary', label: 'Salary Strategist', icon: DollarSign },
    { id: 'tracker', label: 'Job Tracker', icon: BookmarkCheck },
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Sliders },
    { id: 'landing', label: 'Landing Page', icon: Globe },
    { id: '404', label: '404 Error Page', icon: AlertOctagon },
  ];

  return (
    <header className="sticky top-0 z-50 glassmorphism border-b border-slate-200/80 text-slate-800 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer group hover-lift" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] p-0.5 shadow-md shadow-purple-500/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#7C3AED] animate-float" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] to-[#EC4899]">
                  CareerPilot
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 animate-pulse">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-[#6B7280] font-medium hidden sm:block">AI Career Co-Pilot Platform</p>
            </div>
          </div>

          {/* Desktop Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-2.5 py-1.5 rounded-2xl text-xs font-semibold transition-all duration-200 flex items-center space-x-1.5 btn-ripple ${
                    isActive
                      ? 'text-white bg-[#7C3AED] shadow-md shadow-purple-500/20 scale-[1.02]'
                      : 'text-[#6B7280] hover:text-[#1E1E2D] hover:bg-[#EDE7FF]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white animate-pulse' : 'text-[#6B7280]'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${
                      isActive 
                        ? 'bg-white/20 text-white border-white/30' 
                        : 'bg-[#EC4899]/10 text-[#EC4899] border-[#EC4899]/20'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* More Tools Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowMoreDropdown(!showMoreDropdown)}
                className="px-2.5 py-1.5 rounded-2xl text-xs font-semibold text-[#6B7280] hover:text-[#1E1E2D] hover:bg-[#EDE7FF] flex items-center space-x-1 transition"
              >
                <span>More</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] transition-transform duration-200" />
              </button>

              {showMoreDropdown && (
                <div 
                  className="absolute right-0 mt-2 w-52 glassmorphism rounded-2xl p-2 shadow-2xl z-50 animate-scaleUp space-y-1"
                  onMouseLeave={() => setShowMoreDropdown(false)}
                >
                  {secondaryNavItems.map((sItem) => {
                    const SIcon = sItem.icon;
                    return (
                      <button
                        key={sItem.id}
                        onClick={() => {
                          setActiveTab(sItem.id);
                          setShowMoreDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all duration-200 ${
                          activeTab === sItem.id 
                            ? 'bg-[#4F46E5]/10 text-[#4F46E5] font-bold' 
                            : 'text-slate-700 hover:bg-indigo-50/50 hover:text-[#4F46E5]'
                        }`}
                      >
                        <SIcon className="w-3.5 h-3.5 text-[#4F46E5]" />
                        <span>{sItem.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Profile & Score Indicator */}
          <div className="flex items-center space-x-2.5">
            {/* Readiness Score Pill */}
            <div 
              onClick={() => setActiveTab('profile')}
              title="Career Readiness Score"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-50/80 border border-slate-200/80 cursor-pointer hover:border-indigo-300 hover-lift transition"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span className="text-[11px] text-slate-600 font-medium">Readiness:</span>
              <span className="text-[11px] font-bold text-emerald-600">{userProfile.readinessScore}%</span>
            </div>

            {/* Profile or Login Switch */}
            {isLoggedIn ? (
              <button
                id="profile-button"
                onClick={() => setActiveTab('profile')}
                className="flex items-center space-x-2 p-1.5 rounded-2xl glass-card hover:bg-white/90 border border-slate-200/80 hover-lift transition btn-ripple"
              >
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shadow-sm">
                  {userProfile.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-xs font-semibold text-slate-800 hidden lg:inline">{userProfile.name}</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveTab('login')}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs shadow-md shadow-indigo-500/20 hover-lift transition flex items-center space-x-1.5 btn-ripple"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

        </div>

        {/* Mobile Horizontal Navigation Scrollbar */}
        <div className="lg:hidden flex items-center space-x-1 py-2 overflow-x-auto no-scrollbar border-t border-slate-200/80">
          {[...mainNavItems, ...secondaryNavItems].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-shrink-0 px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 btn-ripple ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 bg-slate-100/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};

