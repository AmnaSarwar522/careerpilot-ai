import React, { useState, useEffect } from 'react';
import { 
  User, 
  Target, 
  Award, 
  FileText, 
  Check, 
  Sparkles, 
  Briefcase, 
  Building2, 
  Zap,
  ShieldCheck,
  Edit3,
  Moon,
  Sun,
  Settings,
  Plus,
  Trash2,
  CheckCircle,
  Circle,
  Calendar,
  Globe,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Flame,
  TrendingUp,
  Key,
  Camera,
  DollarSign
} from 'lucide-react';
import { UserCareerProfile, LearningGoalItem, CompletedTaskRecord, AchievementItem } from '../types';

interface ProfileViewPageProps {
  userProfile: UserCareerProfile;
  onSaveProfile: (profile: UserCareerProfile) => void;
  onOpenEditModal: () => void;
}

const AVATAR_PRESETS = [
  { name: 'AI Developer', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { name: 'Tech Lead', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { name: 'Executive Lead', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
  { name: 'Software Engineer', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
  { name: 'Product Designer', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80' }
];

const INITIAL_LEARNING_GOALS: LearningGoalItem[] = [
  { id: 'g1', title: 'Master System Design & Distributed Caching', category: 'System Architecture', targetDate: '2026-08-15', completed: true, progressPct: 100 },
  { id: 'g2', title: 'Achieve 90%+ ATS Match Score on Senior Resume', category: 'Resume & Branding', targetDate: '2026-08-01', completed: true, progressPct: 100 },
  { id: 'g3', title: 'Complete 10 Mock STAR Behavioral Interview Drills', category: 'Interview Skills', targetDate: '2026-08-20', completed: false, progressPct: 60 },
  { id: 'g4', title: 'Pass AWS Certified Solutions Architect Associate', category: 'Certifications', targetDate: '2026-09-01', completed: false, progressPct: 35 },
  { id: 'g5', title: 'Build Generative AI Microservice with Gemini SDK', category: 'Hands-on Projects', targetDate: '2026-08-10', completed: true, progressPct: 100 }
];

const INITIAL_COMPLETED_TASKS: CompletedTaskRecord[] = [
  { id: 't1', title: 'Ran ATS Resume Audit & optimized quantifiable metrics', category: 'Resume', completedAt: '2026-07-24 14:30', xpEarned: 50 },
  { id: 't2', title: 'Practiced "Tell Me About Yourself" STAR Drill with Maya Vance', category: 'Mock Interview', completedAt: '2026-07-25 10:15', xpEarned: 75 },
  { id: 't3', title: 'Generated tailored cover letter for Anthropic Labs', category: 'Application', completedAt: '2026-07-25 16:45', xpEarned: 50 },
  { id: 't4', title: 'Completed Week 1 Study Module: Server-side Express Proxying', category: 'Study Plan', completedAt: '2026-07-26 09:00', xpEarned: 100 },
  { id: 't5', title: 'Executed Salary Counter-Offer Script Benchmark for $148k', category: 'General', completedAt: '2026-07-26 11:20', xpEarned: 60 }
];

const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  { id: 'a1', title: 'Resume Master', description: 'Achieved 85%+ ATS Match Score on master resume', iconName: 'FileText', category: 'Resume', unlocked: true, unlockedAt: '2026-07-24', progress: 100, maxProgress: 100, xpValue: 150 },
  { id: 'a2', title: 'STAR Interview Dynamo', description: 'Completed 5 mock behavioral interview audio/text sessions', iconName: 'Zap', category: 'Interviews', unlocked: true, unlockedAt: '2026-07-25', progress: 5, maxProgress: 5, xpValue: 200 },
  { id: 'a3', title: '7-Day Study Streak', description: 'Maintained 7 consecutive days of active learning', iconName: 'Flame', category: 'Study', unlocked: true, unlockedAt: '2026-07-26', progress: 7, maxProgress: 7, xpValue: 250 },
  { id: 'a4', title: 'Curriculum Conqueror', description: 'Complete 15 study tasks from the customized roadmap', iconName: 'Award', category: 'Study', unlocked: false, progress: 9, maxProgress: 15, xpValue: 300 },
  { id: 'a5', title: 'Pipeline Architect', description: 'Track 5 or more target company applications in candidate tracker', iconName: 'Briefcase', category: 'Tracker', unlocked: true, unlockedAt: '2026-07-22', progress: 5, maxProgress: 5, xpValue: 150 },
  { id: 'a6', title: 'Salary Strategist', description: 'Generate executive compensation benchmarks & counter script', iconName: 'DollarSign', category: 'Compensation', unlocked: true, unlockedAt: '2026-07-26', progress: 100, maxProgress: 100, xpValue: 200 }
];

export const ProfileViewPage: React.FC<ProfileViewPageProps> = ({
  userProfile,
  onSaveProfile,
  onOpenEditModal,
}) => {
  // Navigation tabs inside Profile
  const [activeProfileTab, setActiveProfileTab] = useState<'overview' | 'goals' | 'tasks' | 'achievements' | 'settings'>('overview');

  // Personal Info Form State
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [editForm, setEditForm] = useState({
    name: userProfile.name,
    email: userProfile.email || 'alex.morgan@example.com',
    phone: userProfile.phone || '+1 (415) 890-2341',
    location: userProfile.location || 'San Francisco, CA',
    targetRole: userProfile.targetRole,
    experienceLevel: userProfile.experienceLevel,
    targetIndustry: userProfile.targetIndustry,
    targetSalary: userProfile.targetSalary || '$135,000 - $160,000',
    bio: userProfile.bio || 'Full Stack Engineer building high-throughput apps & AI tools.',
    githubUrl: userProfile.githubUrl || 'https://github.com/alexmorgan',
    linkedinUrl: userProfile.linkedinUrl || 'https://linkedin.com/in/alexmorgan-dev',
    portfolioUrl: userProfile.portfolioUrl || 'https://alexmorgan.dev'
  });

  // Avatar selector state
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(userProfile.avatarUrl || AVATAR_PRESETS[0].url);

  // Learning Goals State
  const [learningGoals, setLearningGoals] = useState<LearningGoalItem[]>(INITIAL_LEARNING_GOALS);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState('Skill Mastery');

  // Completed Tasks State
  const [completedTasks, setCompletedTasks] = useState<CompletedTaskRecord[]>(INITIAL_COMPLETED_TASKS);
  const [taskFilter, setTaskFilter] = useState<string>('All');
  const [newTaskInput, setNewTaskInput] = useState('');

  // Achievements State
  const [achievements, setAchievements] = useState<AchievementItem[]>(INITIAL_ACHIEVEMENTS);

  // Account Settings State
  const [settings, setSettings] = useState({
    emailDigest: true,
    jobAlerts: true,
    studyReminders: true,
    aiModel: 'gemini-3.6-flash',
    autoSave: true,
  });
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleSavePersonalInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: UserCareerProfile = {
      ...userProfile,
      ...editForm,
      avatarUrl
    };
    onSaveProfile(updatedProfile);
    setIsEditingInfo(false);
  };

  const handleSelectAvatar = (url: string) => {
    setAvatarUrl(url);
    onSaveProfile({ ...userProfile, avatarUrl: url });
    setShowAvatarPicker(false);
  };

  // Learning Goal handlers
  const handleToggleGoal = (id: string) => {
    setLearningGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextCompleted = !g.completed;
        return {
          ...g,
          completed: nextCompleted,
          progressPct: nextCompleted ? 100 : 50
        };
      }
      return g;
    }));
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    const newGoal: LearningGoalItem = {
      id: `goal-${Date.now()}`,
      title: newGoalTitle.trim(),
      category: newGoalCategory,
      targetDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      completed: false,
      progressPct: 0
    };
    setLearningGoals(prev => [newGoal, ...prev]);
    setNewGoalTitle('');
  };

  const handleDeleteGoal = (id: string) => {
    setLearningGoals(prev => prev.filter(g => g.id !== id));
  };

  // Completed Task handlers
  const handleAddCompletedTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    const newTask: CompletedTaskRecord = {
      id: `task-${Date.now()}`,
      title: newTaskInput.trim(),
      category: 'General',
      completedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      xpEarned: 50
    };
    setCompletedTasks(prev => [newTask, ...prev]);
    setNewTaskInput('');
  };

  const handleDeleteTask = (id: string) => {
    setCompletedTasks(prev => prev.filter(t => t.id !== id));
  };

  // XP & Level calculations
  const totalXP = completedTasks.reduce((acc, t) => acc + t.xpEarned, 0) + 
                  achievements.filter(a => a.unlocked).reduce((acc, a) => acc + a.xpValue, 0);
  const currentLevel = Math.floor(totalXP / 300) + 1;
  const levelXPProgress = totalXP % 300;

  const handleSaveSettings = () => {
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.current || !passwordForm.newPass) return;
    setPasswordSaved(true);
    setPasswordForm({ current: '', newPass: '', confirm: '' });
    setTimeout(() => setPasswordSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-16">
      
      {/* HEADER BANNER WITH AVATAR & QUICK STATS */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          {/* Avatar & User Details */}
          <div className="flex items-center space-x-5">
            <div className="relative group">
              <img 
                src={avatarUrl} 
                alt={userProfile.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover ring-4 ring-[#4F46E5]/20 shadow-md transition group-hover:opacity-90"
              />
              <button
                onClick={() => setShowAvatarPicker(prev => !prev)}
                className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-md transition text-xs flex items-center space-x-1"
                title="Change Avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center space-x-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {userProfile.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Level {currentLevel} Candidate</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#4F46E5] font-semibold">
                {userProfile.targetRole} • {userProfile.experienceLevel}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{userProfile.location || 'San Francisco, CA'}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{userProfile.email || 'alex.morgan@example.com'}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">{userProfile.targetSalary || '$135,000/yr'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <button
              id="edit-personal-info-btn"
              onClick={() => setIsEditingInfo(prev => !prev)}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] hover:opacity-95 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition flex items-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditingInfo ? 'Close Editor' : 'Edit Personal Info'}</span>
            </button>
          </div>
        </div>

        {/* AVATAR PRESET PICKER POPOVER */}
        {showAvatarPicker && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 animate-fadeIn">
            <span className="text-xs font-bold text-slate-700 block">Choose an Avatar Preset:</span>
            <div className="flex flex-wrap gap-3">
              {AVATAR_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectAvatar(preset.url)}
                  className="flex items-center space-x-2 bg-white hover:bg-slate-100 p-2 rounded-xl border border-slate-200 transition text-left shadow-sm"
                >
                  <img src={preset.url} alt={preset.name} className="w-8 h-8 rounded-full object-cover" />
                  <span className="text-xs text-slate-800 font-semibold">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* XP LEVEL PROGRESS METER */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#4F46E5] flex items-center space-x-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Candidate Career Level {currentLevel} ({totalXP} Total XP)</span>
            </span>
            <span className="text-slate-500">{levelXPProgress} / 300 XP to Level {currentLevel + 1}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.round((levelXPProgress / 300) * 100))}%` }}
            />
          </div>
        </div>

      </div>

      {/* INLINE EDIT PERSONAL INFORMATION FORM */}
      {isEditingInfo && (
        <form onSubmit={handleSavePersonalInfo} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <User className="w-5 h-5 text-[#4F46E5]" />
              <span>Update Personal & Career Information</span>
            </h3>
            <span className="text-xs text-slate-500">All changes save to your local profile session</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            
            <div>
              <label className="text-slate-700 font-bold block mb-1">Full Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
                required
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Email Address</label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Phone Number</label>
              <input
                type="text"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Location</label>
              <input
                type="text"
                value={editForm.location}
                onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Target Role Title</label>
              <input
                type="text"
                value={editForm.targetRole}
                onChange={(e) => setEditForm({ ...editForm, targetRole: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
                required
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Experience Level</label>
              <input
                type="text"
                value={editForm.experienceLevel}
                onChange={(e) => setEditForm({ ...editForm, experienceLevel: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Target Industry</label>
              <input
                type="text"
                value={editForm.targetIndustry}
                onChange={(e) => setEditForm({ ...editForm, targetIndustry: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Target Base Salary</label>
              <input
                type="text"
                value={editForm.targetSalary}
                onChange={(e) => setEditForm({ ...editForm, targetSalary: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">GitHub Profile URL</label>
              <input
                type="text"
                value={editForm.githubUrl}
                onChange={(e) => setEditForm({ ...editForm, githubUrl: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">LinkedIn Profile URL</label>
              <input
                type="text"
                value={editForm.linkedinUrl}
                onChange={(e) => setEditForm({ ...editForm, linkedinUrl: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Portfolio Website URL</label>
              <input
                type="text"
                value={editForm.portfolioUrl}
                onChange={(e) => setEditForm({ ...editForm, portfolioUrl: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="text-slate-700 font-bold block mb-1">Professional Bio & Career Goals</label>
              <textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                rows={2}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5] resize-none"
              />
            </div>

          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsEditingInfo(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white text-xs font-bold shadow-md"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      )}

      {/* SECTION TABS SWITCHER */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 overflow-x-auto custom-scrollbar">
        <div className="flex items-center space-x-2 min-w-max">
          {[
            { id: 'overview', label: 'Personal Overview', icon: User },
            { id: 'goals', label: 'Learning Goals', icon: Target, count: learningGoals.length },
            { id: 'tasks', label: 'Completed Tasks', icon: CheckCircle, count: completedTasks.length },
            { id: 'achievements', label: 'Achievements', icon: Award, count: achievements.filter(a => a.unlocked).length },
            { id: 'settings', label: 'Account Settings', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeProfileTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`profile-tab-${tab.id}`}
                onClick={() => setActiveProfileTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.2 rounded-full text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PERSONAL OVERVIEW */}
      {activeProfileTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Key Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Role Readiness Index</span>
              <div className="text-3xl font-black text-emerald-600">{userProfile.readinessScore}%</div>
              <p className="text-[11px] text-slate-500">Calculated across ATS scans & interview drills</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Base Compensation</span>
              <div className="text-xl font-extrabold text-slate-900">{userProfile.targetSalary || '$135,000 - $160,000'}</div>
              <p className="text-[11px] text-slate-500">San Francisco Bay Area / Remote</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Verified Technical Competencies</span>
              <div className="text-xl font-extrabold text-[#4F46E5]">{userProfile.skills.length} Core Skills</div>
              <p className="text-[11px] text-slate-500">React, TypeScript, Express, AI SDKs</p>
            </div>

          </div>

          {/* Social Links & Bio */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <User className="w-4 h-4 text-[#4F46E5]" />
              <span>Personal Bio & Online Profiles</span>
            </h3>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {userProfile.bio || 'Full Stack Developer building high-throughput applications, serverless microservices, and modern AI tools.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {userProfile.githubUrl && (
                <a
                  href={userProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs text-slate-700 flex items-center space-x-2 transition font-semibold"
                >
                  <Github className="w-4 h-4 text-slate-700" />
                  <span>GitHub Profile</span>
                </a>
              )}

              {userProfile.linkedinUrl && (
                <a
                  href={userProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs text-slate-700 flex items-center space-x-2 transition font-semibold"
                >
                  <Linkedin className="w-4 h-4 text-[#4F46E5]" />
                  <span>LinkedIn Network</span>
                </a>
              )}

              {userProfile.portfolioUrl && (
                <a
                  href={userProfile.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs text-slate-700 flex items-center space-x-2 transition font-semibold"
                >
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <span>Portfolio Site</span>
                </a>
              )}
            </div>
          </div>

          {/* Master Resume Source Text */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-[#7C3AED]" />
                <span>Master Resume Source Document</span>
              </h3>

              <button
                onClick={onOpenEditModal}
                className="text-xs text-[#4F46E5] font-bold hover:underline"
              >
                Update Resume Source
              </button>
            </div>

            <pre className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap font-mono leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
              {userProfile.resumeText}
            </pre>
          </div>

        </div>
      )}

      {/* TAB 2: LEARNING GOALS */}
      {activeProfileTab === 'goals' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Target className="w-5 h-5 text-[#4F46E5]" />
                  <span>Target Learning Goals & Skill Objectives</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Track completion status and milestones toward your dream engineering role.
                </p>
              </div>

              <span className="text-xs font-bold text-[#4F46E5] px-3 py-1 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-full">
                {learningGoals.filter(g => g.completed).length} of {learningGoals.length} Completed
              </span>
            </div>

            {/* Add New Learning Goal Form */}
            <form onSubmit={handleAddGoal} className="flex flex-col sm:flex-row items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <input
                type="text"
                placeholder="Add a new learning objective (e.g. Master Docker container orchestration...)"
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="flex-1 bg-white border border-slate-200 focus:border-[#4F46E5] rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <select
                value={newGoalCategory}
                onChange={(e) => setNewGoalCategory(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium"
              >
                <option value="Skill Mastery">Skill Mastery</option>
                <option value="System Architecture">System Architecture</option>
                <option value="Resume & Branding">Resume & Branding</option>
                <option value="Interview Skills">Interview Skills</option>
                <option value="Certifications">Certifications</option>
                <option value="Hands-on Projects">Hands-on Projects</option>
              </select>
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Goal</span>
              </button>
            </form>

            {/* Learning Goals List */}
            <div className="space-y-3">
              {learningGoals.map((goal) => (
                <div
                  key={goal.id}
                  className={`p-4 rounded-2xl border transition space-y-3 ${
                    goal.completed 
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-700' 
                      : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleToggleGoal(goal.id)}
                        className="transition hover:scale-110"
                      >
                        {goal.completed ? (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#4F46E5] border border-slate-200 mr-2">
                          {goal.category}
                        </span>
                        <span className={`text-xs sm:text-sm font-semibold ${goal.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                          {goal.title}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] text-slate-500 font-medium hidden sm:inline-block">
                        Target: {goal.targetDate}
                      </span>
                      <button
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 rounded transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Goal Progress Bar */}
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        goal.completed ? 'bg-emerald-500' : 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]'
                      }`}
                      style={{ width: `${goal.progressPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* TAB 3: COMPLETED TASKS */}
      {activeProfileTab === 'tasks' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>Activity Log & Completed Milestones</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  History of verified career preparation tasks completed across all studios.
                </p>
              </div>

              {/* Filter */}
              <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                {['All', 'Resume', 'Mock Interview', 'Study Plan', 'Application'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setTaskFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                      taskFilter === cat 
                        ? 'bg-emerald-600 text-white' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Add Custom Task */}
            <form onSubmit={handleAddCompletedTask} className="flex items-center space-x-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <input
                type="text"
                placeholder="Log a custom completed task (e.g. Read Google Engineering System Design blog...)"
                value={newTaskInput}
                onChange={(e) => setNewTaskInput(e.target.value)}
                className="flex-1 bg-white border border-slate-200 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Log Task (+50 XP)</span>
              </button>
            </form>

            {/* Completed Task Rows */}
            <div className="space-y-2.5">
              {completedTasks
                .filter(t => taskFilter === 'All' || t.category === taskFilter)
                .map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between space-x-3 text-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-900">{task.title}</span>
                          <span className="text-[10px] px-2 py-0.2 rounded bg-white text-emerald-700 border border-emerald-200 font-semibold">
                            {task.category}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 block">{task.completedAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                        +{task.xpEarned} XP
                      </span>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 rounded transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>

          </div>

        </div>
      )}

      {/* TAB 4: ACHIEVEMENTS */}
      {activeProfileTab === 'achievements' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>Gamified Achievements & Milestone Trophies</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Earn achievement badges and XP multipliers by making steady career progress.
                </p>
              </div>

              <span className="text-xs font-bold text-amber-800 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full">
                {achievements.filter(a => a.unlocked).length} of {achievements.length} Unlocked
              </span>
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-5 rounded-2xl border transition space-y-3 flex flex-col justify-between shadow-sm ${
                    ach.unlocked 
                      ? 'bg-slate-50 border-amber-200' 
                      : 'bg-slate-50/50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-2xl ${
                        ach.unlocked ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-200 text-slate-500'
                      }`}>
                        <Award className="w-5 h-5" />
                      </div>

                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                        {ach.category}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-slate-900 text-sm">{ach.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{ach.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className={ach.unlocked ? 'text-amber-700' : 'text-slate-500'}>
                        {ach.unlocked ? `Unlocked (${ach.unlockedAt})` : 'In Progress'}
                      </span>
                      <span className="text-amber-700">+{ach.xpValue} XP</span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${ach.unlocked ? 'bg-amber-500' : 'bg-slate-400'}`}
                        style={{ width: `${Math.min(100, Math.round((ach.progress / ach.maxProgress) * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* TAB 5: ACCOUNT SETTINGS */}
      {activeProfileTab === 'settings' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Notifications & AI Model Preferences */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-[#4F46E5]" />
                  <span>Account & System Preferences</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Manage email digests, security settings, and AI engine preferences.
                </p>
              </div>

              <button
                onClick={handleSaveSettings}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs shadow-md transition flex items-center space-x-1.5"
              >
                {settingsSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Settings className="w-4 h-4" />}
                <span>{settingsSaved ? 'Saved!' : 'Save Preferences'}</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              
              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 block">Weekly Career Progress Digest</span>
                  <span className="text-slate-500">Receive weekly summaries of completed milestones & target role leads.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailDigest}
                  onChange={(e) => setSettings({ ...settings, emailDigest: e.target.checked })}
                  className="w-4 h-4 accent-[#4F46E5] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 block">Active Job Application Alerts</span>
                  <span className="text-slate-500">Get notified when tracked applications require follow-up actions.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.jobAlerts}
                  onChange={(e) => setSettings({ ...settings, jobAlerts: e.target.checked })}
                  className="w-4 h-4 accent-[#4F46E5] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 block">Active Gemini Intelligence Model</span>
                  <span className="text-slate-500">Server-side high throughput Gemini 3.6 Flash engine.</span>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                  gemini-3.6-flash (Active)
                </span>
              </div>

            </div>
          </div>

          {/* Change Password & Security */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Key className="w-4 h-4 text-[#7C3AED]" />
              <span>Password & Security Controls</span>
            </h3>

            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordForm.newPass}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs shadow-md transition"
              >
                {passwordSaved ? 'Password Updated!' : 'Update Security Credentials'}
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
};
