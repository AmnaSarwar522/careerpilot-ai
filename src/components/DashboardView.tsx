import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  Mic, 
  MapPin, 
  DollarSign, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  Target, 
  ChevronRight,
  Briefcase,
  Search,
  Bell,
  User,
  BookOpen,
  Mail,
  Sliders,
  X,
  Check,
  Activity,
  BarChart3,
  Flame,
  LayoutDashboard,
  ListTodo,
  History,
  Lightbulb,
  ChevronDown
} from 'lucide-react';
import { UserCareerProfile, JobApplication } from '../types';

interface DashboardViewProps {
  setActiveTab: (tab: string) => void;
  userProfile: UserCareerProfile;
  applications: JobApplication[];
  onOpenProfile: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setActiveTab,
  userProfile,
  applications,
  onOpenProfile,
}) => {
  // Local state for dashboard interactivity
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSidebarSection, setActiveSidebarSection] = useState<'overview' | 'learning' | 'goals' | 'analytics' | 'tools'>('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Sample Notifications list
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'ATS Scan Completed',
      message: 'Your resume matched 88% for Senior Full Stack Engineer role at OpenAI.',
      time: '10 mins ago',
      read: false,
      type: 'success'
    },
    {
      id: '2',
      title: 'Upcoming Interview',
      message: 'System Design STAR interview with Stripe scheduled for tomorrow at 2:00 PM.',
      time: '1 hour ago',
      read: false,
      type: 'warning'
    },
    {
      id: '3',
      title: 'AI Recommendation Ready',
      message: 'Maya Vance suggested adding 2 quantitative metrics to your Redis Caching bullet.',
      time: '3 hours ago',
      read: true,
      type: 'info'
    }
  ]);

  // Sample Upcoming Goals checklist
  const [goals, setGoals] = useState([
    { id: 'g1', title: 'Complete 3 STAR mock drills on Distributed Systems', dueDate: 'Today, 5:00 PM', category: 'Interview Prep', completed: false, priority: 'High' },
    { id: 'g2', title: 'Tailor Cover Letter for Stripe Senior Engineer opening', dueDate: 'Tomorrow', category: 'Outreach', completed: true, priority: 'Critical' },
    { id: 'g3', title: 'Study Redis Caching & DB Sharding in Study Planner', dueDate: 'Jul 28, 2026', category: 'Skill Gap', completed: false, priority: 'Medium' },
    { id: 'g4', title: 'Follow up on Applied status with Headhunter at Google', dueDate: 'Jul 29, 2026', category: 'Networking', completed: false, priority: 'High' },
  ]);

  // Sample Recent Activities Feed
  const recentActivities = [
    { id: 'a1', action: 'ATS Resume Scan', detail: '88% match score achieved for Senior Engineer JD', timestamp: '22 mins ago', icon: FileText, color: 'text-[#4F46E5] bg-[#4F46E5]/10' },
    { id: 'a2', action: 'Mock Interview Practice', detail: 'STAR question on System Architecture scored 92/100', timestamp: '2 hours ago', icon: Mic, color: 'text-emerald-600 bg-emerald-50' },
    { id: 'a3', action: 'Cover Letter Generated', detail: 'Created tailored outreach draft for OpenAI', timestamp: 'Yesterday', icon: Mail, color: 'text-[#7C3AED] bg-[#7C3AED]/10' },
    { id: 'a4', action: 'Study Module Completed', detail: 'Finished Week 1: Express API Proxy Architecture', timestamp: '2 days ago', icon: BookOpen, color: 'text-[#EC4899] bg-[#EC4899]/10' },
  ];

  // Sample Recent Sessions
  const recentSessions = [
    { id: 's1', type: 'STAR Interview Practice', topic: 'Scaling Express Backend Microservices', score: '92%', duration: '14 min', date: 'Jul 25, 2026' },
    { id: 's2', type: 'AI Coaching Chat', topic: '1:1 Session with Maya Vance (Recruiter)', score: 'Completed', duration: '22 min', date: 'Jul 24, 2026' },
    { id: 's3', type: 'ATS Resume Optimization', topic: 'Quantified Bullet Point Rewrite', score: '88% ATS', duration: '8 min', date: 'Jul 23, 2026' },
  ];

  // Sample AI Smart Suggestions
  const aiSuggestions = [
    {
      id: 'sug1',
      title: 'High-Impact Resume Polish',
      suggestion: 'Quantify your second bullet point under React architecture. Adding "reduced bundle load time by 38%" increases recruiter interest by 24%.',
      actionTab: 'resume',
      actionLabel: 'Optimize Bullet',
      badge: 'Resume'
    },
    {
      id: 'sug2',
      title: 'Targeted STAR Interview Drill',
      suggestion: 'Practice a 2-minute STAR drill on handling distributed database failovers before your Stripe technical round.',
      actionTab: 'interview',
      actionLabel: 'Launch Studio',
      badge: 'Interview'
    }
  ];

  const quickToolsList = [
    { id: 'resume', name: 'Resume Analyzer', desc: 'ATS keyword match & bullet rewrites', icon: FileText, color: 'from-[#4F46E5] to-[#7C3AED]', badge: '88% Match' },
    { id: 'cover-letter', name: 'Cover Letter', desc: 'Company-tailored outreach letters', icon: Mail, color: 'from-[#7C3AED] to-[#EC4899]', badge: 'AI Writer' },
    { id: 'skill-gap', name: 'Skill Gap', desc: 'Pinpoint 2026 market missing skills', icon: Target, color: 'from-emerald-600 to-teal-600', badge: 'Market Delta' },
    { id: 'interview', name: 'Mock Interview', desc: 'Live STAR voice dictation drills', icon: Mic, color: 'from-rose-500 to-amber-500', badge: 'Voice AI' },
    { id: 'study-planner', name: 'Study Planner', desc: '4-week structured curriculum', icon: BookOpen, color: 'from-cyan-600 to-blue-600', badge: 'Weekly Schedule' },
    { id: 'roadmap', name: 'Career Roadmap', desc: '3-phase step-by-step career path', icon: MapPin, color: 'from-[#4F46E5] to-[#EC4899]', badge: 'Milestones' },
    { id: 'salary', name: 'Salary Strategist', desc: 'Comp percentile benchmarks', icon: DollarSign, color: 'from-amber-500 to-orange-600', badge: '$165k Benchmark' },
    { id: 'tracker', name: 'Job Tracker', desc: 'Kanban pipeline application board', icon: Briefcase, color: 'from-teal-600 to-emerald-600', badge: 'Active Pipeline' },
  ];

  const handleToggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* 1. Top Navbar / Search & Notification Action Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Search Bar */}
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools, goals, or activities..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#4F46E5] transition"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Quick Controls */}
        <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
          
          {/* Notifications Popover */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileDropdown(false);
              }}
              className="relative p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] text-white text-[9px] font-black flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl p-4 shadow-xl z-50 space-y-3 animate-scaleUp">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-4 h-4 text-[#4F46E5]" />
                    <span className="text-xs font-bold text-slate-900">Notifications</span>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[10px] text-[#4F46E5] font-semibold hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        n.read ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-[#4F46E5]/5 border-[#4F46E5]/20 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>{n.title}</span>
                        <span className="text-[9px] text-slate-400 font-normal">{n.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center space-x-2.5 p-1.5 px-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] flex items-center justify-center font-extrabold text-white text-xs shadow-sm">
                {userProfile.name.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <span className="text-xs font-bold text-slate-900 block leading-none">{userProfile.name}</span>
                <span className="text-[10px] text-[#4F46E5] font-semibold">{userProfile.readinessScore}% Readiness</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {showProfileDropdown && (
              <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl p-3 shadow-xl z-50 space-y-1 animate-scaleUp">
                <div className="p-2 border-b border-slate-200 text-xs">
                  <span className="font-bold text-slate-900 block">{userProfile.name}</span>
                  <span className="text-slate-500 text-[11px] block">{userProfile.targetRole}</span>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setShowProfileDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 transition"
                >
                  <User className="w-3.5 h-3.5 text-[#4F46E5]" />
                  <span>View Career Profile</span>
                </button>

                <button
                  onClick={() => {
                    onOpenProfile();
                    setShowProfileDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 transition"
                >
                  <Sliders className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>Edit Target & Resume</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setShowProfileDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 transition"
                >
                  <Sliders className="w-3.5 h-3.5 text-slate-500" />
                  <span>Preferences & Config</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* 2. Sidebar Navigation + Dashboard Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Mini Sidebar Controls */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm space-y-2 sticky top-24">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 block">
              Dashboard Sections
            </span>

            <nav className="space-y-1">
              {[
                { id: 'overview', label: 'Overview & Welcome', icon: LayoutDashboard },
                { id: 'learning', label: 'Learning Progress', icon: BookOpen },
                { id: 'goals', label: 'Upcoming Goals', icon: ListTodo },
                { id: 'analytics', label: 'Career Analytics', icon: BarChart3 },
                { id: 'tools', label: 'Quick AI Tools', icon: Zap },
              ].map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSidebarSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSidebarSection(sec.id as any)}
                    className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2.5 ${
                      isActive 
                        ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20' 
                        : 'text-[#6B7280] hover:text-[#1E1E2D] hover:bg-[#EDE7FF]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#6B7280]'}`} />
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Profile Summary Box */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-1 text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Active Target</span>
                <span className="font-extrabold text-slate-900 block truncate">{userProfile.targetRole}</span>
                <span className="text-slate-500 text-[11px] block">{userProfile.experienceLevel} • {userProfile.targetIndustry}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Main Dashboard Workspace */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* Welcome Card Section */}
          <div className="relative overflow-hidden rounded-3xl animated-gradient-bg p-6 sm:p-8 shadow-xl text-white animate-slide-up hover-lift">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none animate-float" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-float" />
                  <span>Career Engine Active • 2026 AI Co-Pilot</span>
                </div>
                
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white font-poppins">
                  Welcome back, {userProfile.name}!
                </h1>
                
                <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed font-sans">
                  Targeting <strong>{userProfile.targetRole}</strong> in <strong>{userProfile.targetIndustry}</strong>. You are currently in the top 10% candidate preparation tier.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => setActiveTab('coach')}
                    className="px-5 py-2.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold text-xs sm:text-sm shadow-md transition hover-lift flex items-center space-x-2 btn-ripple"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>Launch AI Coach Chat</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </button>

                  <button
                    onClick={() => setActiveTab('resume')}
                    className="px-4 py-2.5 rounded-2xl bg-white border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-purple-50 font-extrabold text-xs sm:text-sm transition hover-lift flex items-center space-x-1.5 btn-ripple shadow-sm"
                  >
                    <FileText className="w-4 h-4 text-[#7C3AED]" />
                    <span>Run ATS Resume Scan</span>
                  </button>
                </div>
              </div>

              {/* Career Readiness Gauge Arc */}
              <div className="w-full lg:w-auto glass-dark border border-white/20 rounded-2xl p-5 text-center space-y-3 min-w-[240px] hover-lift">
                <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider block">Career Readiness Score</span>
                
                <div className="relative inline-flex items-center justify-center">
                  <span className="text-4xl font-black text-white font-poppins">{userProfile.readinessScore}%</span>
                </div>

                <div className="w-full bg-black/40 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div 
                    className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] h-full rounded-full transition-all duration-1000 shadow-sm" 
                    style={{ width: `${userProfile.readinessScore}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-indigo-200 pt-1">
                  <span>ATS Score: <strong className="text-white">88%</strong></span>
                  <span>STAR Drills: <strong className="text-white">92%</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Statistics Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="bg-[#FFFFFF] border border-slate-200/80 p-4 sm:p-5 rounded-2xl space-y-2 shadow-sm card-hover">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">ATS Score</span>
                <FileText className="w-4 h-4 text-[#06B6D4] animate-pulse" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#1E1E2D] font-poppins">88%</div>
              <div className="text-[10px] font-semibold text-emerald-600 flex items-center space-x-1">
                <TrendingUp className="w-3 h-3" />
                <span>+12% vs last scan</span>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-slate-200/80 p-4 sm:p-5 rounded-2xl space-y-2 shadow-sm card-hover">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">STAR Interview</span>
                <Mic className="w-4 h-4 text-[#06B6D4] animate-pulse" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#1E1E2D] font-poppins">92 / 100</div>
              <div className="text-[10px] font-semibold text-emerald-600 flex items-center space-x-1">
                <Check className="w-3 h-3" />
                <span>12 STAR drills passed</span>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-slate-200/80 p-4 sm:p-5 rounded-2xl space-y-2 shadow-sm card-hover">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Active Pipeline</span>
                <Briefcase className="w-4 h-4 text-[#06B6D4]" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#1E1E2D] font-poppins">{applications.length} Roles</div>
              <div className="text-[10px] font-semibold text-[#7C3AED]">
                <span>{applications.filter(a => a.status === 'Interviewing').length} interviewing</span>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-slate-200/80 p-4 sm:p-5 rounded-2xl space-y-2 shadow-sm card-hover">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Study Velocity</span>
                <Flame className="w-4 h-4 text-[#06B6D4] animate-float" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#1E1E2D] font-poppins">14 hrs / wk</div>
              <div className="text-[10px] font-semibold text-[#EC4899]">
                <span>Week 2 of 4 Curriculum</span>
              </div>
            </div>

          </div>

          {/* 4. Charts Section (ATS Score Trend & Learning Velocity) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Chart 1: Career Readiness Growth SVG Area Chart */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-[#4F46E5]" />
                  <h3 className="text-sm font-bold text-slate-900">Career Readiness Score Trajectory</h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20">6 Weeks</span>
              </div>

              {/* Custom SVG Line Chart */}
              <div className="h-44 w-full pt-2 flex flex-col justify-between">
                <svg className="w-full h-32 overflow-visible" viewBox="0 0 300 100" preserveAspectRatio="none">
                  <line x1="0" y1="20" x2="300" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="0" y1="50" x2="300" y2="50" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="0" y1="80" x2="300" y2="80" stroke="#e2e8f0" strokeDasharray="3 3" />

                  <defs>
                    <linearGradient id="chartGradientLight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <polygon points="0,85 50,75 100,60 150,45 200,30 250,20 300,12 300,100 0,100" fill="url(#chartGradientLight)" />

                  <polyline
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="3"
                    strokeLinecap="round"
                    points="0,85 50,75 100,60 150,45 200,30 250,20 300,12"
                  />

                  <circle cx="0" cy="85" r="4" fill="#4F46E5" />
                  <circle cx="50" cy="75" r="4" fill="#4F46E5" />
                  <circle cx="100" cy="60" r="4" fill="#4F46E5" />
                  <circle cx="150" cy="45" r="4" fill="#4F46E5" />
                  <circle cx="200" cy="30" r="4" fill="#4F46E5" />
                  <circle cx="250" cy="20" r="4" fill="#4F46E5" />
                  <circle cx="300" cy="12" r="5" fill="#059669" />
                </svg>

                <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold px-1">
                  <span>Wk 1 (55%)</span>
                  <span>Wk 2 (62%)</span>
                  <span>Wk 3 (71%)</span>
                  <span>Wk 4 (78%)</span>
                  <span>Wk 5 (82%)</span>
                  <span className="text-emerald-600 font-bold">Wk 6 (88%)</span>
                </div>
              </div>
            </div>

            {/* Chart 2: Weekly Learning Progress Bar Chart */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="text-sm font-bold text-slate-900">Weekly Study Hours vs Goal</h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">Target: 15h</span>
              </div>

              <div className="space-y-3 pt-1">
                {[
                  { day: 'Mon', hrs: 3.5, target: 3 },
                  { day: 'Tue', hrs: 4.0, target: 3 },
                  { day: 'Wed', hrs: 2.5, target: 3 },
                  { day: 'Thu', hrs: 3.0, target: 3 },
                  { day: 'Fri', hrs: 1.0, target: 3 },
                ].map((d, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-800 font-semibold">{d.day}</span>
                      <span className="text-slate-500">{d.hrs} hrs logged</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] h-full rounded-full transition-all duration-700"
                        style={{ width: `${(d.hrs / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 5. Learning Progress Card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#EC4899]/10 text-[#EC4899] border border-[#EC4899]/20 uppercase tracking-wider">
                  Active Study Curriculum
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                  Week 2: Advanced React 19 Performance & Custom Hooks
                </h3>
              </div>

              <button
                onClick={() => setActiveTab('study-planner')}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#4F46E5] text-xs font-bold transition flex items-center space-x-1.5"
              >
                <span>View Full Study Planner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Weekly Milestone Project</span>
                <p className="text-xs font-bold text-slate-900">Build Mock Interview Studio with Web Speech Voice API</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Curriculum Completion</span>
                <p className="text-xs font-bold text-emerald-600">65% Completed (12 of 18 micro-tasks)</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Estimated Time Remaining</span>
                <p className="text-xs font-bold text-[#4F46E5]">4.5 Hours this week</p>
              </div>
            </div>
          </div>

          {/* 6. AI Suggestions Section */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-bold text-slate-900">Smart AI Career Recommendations</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiSuggestions.map((sug) => (
                <div
                  key={sug.id}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                        {sug.badge}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{sug.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{sug.suggestion}</p>
                  </div>

                  <button
                    onClick={() => setActiveTab(sug.actionTab)}
                    className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] pt-2 border-t border-slate-200 flex items-center justify-between"
                  >
                    <span>{sug.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Upcoming Goals Checklist */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2">
                <ListTodo className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">Upcoming Target Goals & Milestones</h3>
              </div>
              <span className="text-xs text-slate-500">{goals.filter(g => g.completed).length} of {goals.length} completed</span>
            </div>

            <div className="space-y-2.5">
              {goals.map((g) => (
                <div
                  key={g.id}
                  onClick={() => handleToggleGoal(g.id)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between space-x-3 ${
                    g.completed 
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-600' 
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80 text-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {g.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-400 flex-shrink-0" />
                    )}
                    <div>
                      <span className={`text-xs font-semibold ${g.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {g.title}
                      </span>
                      <span className="text-[10px] text-slate-500 block">Due: {g.dueDate} • {g.category}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    g.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {g.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Quick Tools Grid Launcher */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Zap className="w-5 h-5 text-[#4F46E5]" />
                <span>AI Career Tool Launchers</span>
              </h3>
              <span className="text-xs text-slate-500">All 8 Suite Modules Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickToolsList.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.id}
                    onClick={() => setActiveTab(tool.id)}
                    className="bg-white border border-slate-200/80 hover:border-[#4F46E5]/60 rounded-2xl p-4 hover:bg-slate-50/80 transition cursor-pointer space-y-3 shadow-sm hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${tool.color} flex items-center justify-center text-white shadow-sm`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {tool.badge}
                        </span>
                      </div>

                      <h4 className="font-bold text-slate-900 text-xs group-hover:text-[#4F46E5] transition">
                        {tool.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                        {tool.desc}
                      </p>
                    </div>

                    <div className="text-[10px] text-[#4F46E5] font-bold flex items-center justify-between pt-2 border-t border-slate-200">
                      <span>Launch Tool</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 9. Recent Activities & Recent Sessions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Activity Feed */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-[#4F46E5]" />
                  <span>Recent Career Activities</span>
                </h3>
              </div>

              <div className="space-y-3">
                {recentActivities.map((act) => {
                  const Icon = act.icon;
                  return (
                    <div key={act.id} className="flex items-start space-x-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className={`w-8 h-8 rounded-lg ${act.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">{act.action}</span>
                          <span className="text-[9px] text-slate-400">{act.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-slate-600">{act.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Sessions */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <History className="w-4 h-4 text-[#7C3AED]" />
                  <span>Recent AI Sessions</span>
                </h3>
              </div>

              <div className="space-y-3">
                {recentSessions.map((sess) => (
                  <div key={sess.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{sess.type}</span>
                      <span className="text-emerald-700 font-bold text-[10px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {sess.score}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px]">{sess.topic}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>{sess.date}</span>
                      <span>Duration: {sess.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
