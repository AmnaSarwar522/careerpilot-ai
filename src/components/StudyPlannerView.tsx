import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle, 
  Circle, 
  Clock, 
  Calendar, 
  RefreshCw, 
  Code, 
  Target, 
  TrendingUp, 
  ListCheck, 
  CalendarDays, 
  CheckSquare, 
  ChevronRight, 
  Flame, 
  GraduationCap
} from 'lucide-react';
import { StudyPlanResult, UserCareerProfile, StudyTask, WeeklyStudyModule, MonthlyProgressStep, CalendarStudyEvent } from '../types';

interface StudyPlannerViewProps {
  userProfile: UserCareerProfile;
}

const GOAL_PRESETS = [
  'Land Senior Full-Stack Role at Tier 1 Tech',
  'Master System Design & High-Throughput APIs',
  'Ace FAANG Technical & STAR Behavioral Interviews',
  'Build Generative AI Apps with Gemini SDK & RAG',
  'Pass AWS Solutions Architect Professional Exam'
];

export const StudyPlannerView: React.FC<StudyPlannerViewProps> = ({ userProfile }) => {
  // Input selections
  const [studyGoal, setStudyGoal] = useState(`Master ${userProfile.targetRole || 'Software Engineering'} & Pass Technical Interviews`);
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [timeframeWeeks, setTimeframeWeeks] = useState(4);
  const [deadlineDate, setDeadlineDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 28);
    return d.toISOString().split('T')[0];
  });
  const [focusSkillsInput, setFocusSkillsInput] = useState('System Design, TypeScript, Gemini AI, Microservices');
  
  const [activeTab, setActiveTab] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Checklist' | 'Calendar'>('Weekly');
  const [checklistFilter, setChecklistFilter] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [loading, setLoading] = useState(false);

  // Default initial study plan state
  const [studyPlan, setStudyPlan] = useState<StudyPlanResult>(() => getInitialFallbackPlan(
    userProfile.targetRole || 'Software Engineer',
    studyGoal,
    hoursPerDay,
    hoursPerWeek,
    deadlineDate
  ));

  // Toggle task completion across weekly modules
  const handleToggleTask = (weekIdx: number, taskIdx: number) => {
    setStudyPlan(prev => {
      const newModules = prev.weeklyModules.map((m, wI) => {
        if (wI !== weekIdx) return m;
        const newTasks = [...m.dailyTasks];
        newTasks[taskIdx] = {
          ...newTasks[taskIdx],
          completed: !newTasks[taskIdx].completed
        };
        return { ...m, dailyTasks: newTasks };
      });

      // Also sync calendar events if available
      const toggledTask = prev.weeklyModules[weekIdx].dailyTasks[taskIdx];
      const newCal = prev.calendarEvents?.map(ev => {
        if (ev.title.toLowerCase() === toggledTask.taskTitle.toLowerCase()) {
          return { ...ev, completed: !toggledTask.completed };
        }
        return ev;
      });

      return {
        ...prev,
        weeklyModules: newModules,
        calendarEvents: newCal
      };
    });
  };

  // Toggle calendar event directly
  const handleToggleCalendarEvent = (eventId: string) => {
    setStudyPlan(prev => {
      if (!prev.calendarEvents) return prev;
      const newCal = prev.calendarEvents.map(ev => {
        if (ev.id === eventId) {
          return { ...ev, completed: !ev.completed };
        }
        return ev;
      });
      return { ...prev, calendarEvents: newCal };
    });
  };

  // Generate customized plan using AI backend API endpoint
  const handleGeneratePlan = async () => {
    setLoading(true);

    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/study-plan/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: studyGoal,
          studyGoal: studyGoal,
          hoursPerDay,
          hoursPerWeek,
          deadline: deadlineDate,
          deadlineDate: deadlineDate,
          timeframeWeeks,
          focusSkills: focusSkillsInput.split(',').map(s => s.trim()),
          userProfile
        })
      });

      const rawText = await response.text();
      let data: any = {};
      try {
        data = JSON.parse(rawText);
      } catch (pErr) {
        console.warn('Study plan response was not JSON:', pErr, rawText);
      }

      if (response.ok && (data.plan || data.weeklyModules)) {
        setStudyPlan(data.plan || data);
      } else {
        throw new Error(data.error || 'Failed to generate study plan');
      }
    } catch (err) {
      console.error('Error generating study plan:', err);
      // Fallback
      setStudyPlan(getInitialFallbackPlan(
        userProfile.targetRole || 'Software Engineer',
        studyGoal,
        hoursPerDay,
        hoursPerWeek,
        deadlineDate
      ));
    } finally {
      setLoading(false);
    }
  };

  // Calculations for Progress Bar & Checklist
  const allTasks = studyPlan.weeklyModules.flatMap((m, wIdx) => 
    m.dailyTasks.map((t, tIdx) => ({ ...t, weekIdx: wIdx, taskIdx: tIdx, weekNumber: m.weekNumber }))
  );
  const totalTasksCount = allTasks.length;
  const completedTasksCount = allTasks.filter(t => t.completed).length;
  const progressPercent = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const totalHours = studyPlan.weeklyModules.reduce((acc, m) => acc + (m.dailyTasks.reduce((tAcc, t) => tAcc + (t.durationMinutes || 60), 0) / 60), 0);
  const completedHours = Math.round(allTasks.filter(t => t.completed).reduce((acc, t) => acc + ((t.durationMinutes || 60) / 60), 0));

  const filteredTasks = allTasks.filter(t => {
    if (checklistFilter === 'Pending') return !t.completed;
    if (checklistFilter === 'Completed') return t.completed;
    return true;
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-16">
      
      {/* Top Header & Inputs Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] text-xs font-bold">
              <GraduationCap className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>AI Career Study Planner & Progress Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Personalized Study & Upskilling Roadmap
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Define your study commitment, target deadline, and career goal to construct a structured daily checklist, weekly modules, monthly progress milestones, and interactive calendar.
            </p>
          </div>

          <button
            id="generate-study-plan-btn"
            onClick={handleGeneratePlan}
            disabled={loading}
            className="w-full lg:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center space-x-2 flex-shrink-0"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating Plan...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Custom Study Plan</span>
              </>
            )}
          </button>
        </div>

        {/* Input Parameters Box */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Plan Parameters & Input Controls</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Control 1: Goal Input */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                <Target className="w-3.5 h-3.5 text-[#4F46E5]" />
                <span>Primary Goal</span>
              </label>
              <input
                id="study-goal-input"
                type="text"
                value={studyGoal}
                onChange={(e) => setStudyGoal(e.target.value)}
                placeholder="e.g. Master Full-Stack Architecture & Land $160k Senior Dev Role..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#4F46E5] rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              {/* Presets */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {GOAL_PRESETS.slice(0, 3).map((preset, i) => (
                  <button
                    key={i}
                    onClick={() => setStudyGoal(preset)}
                    className="text-[10px] bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-[#4F46E5] px-2 py-0.5 rounded-lg transition"
                  >
                    + {preset.slice(0, 28)}...
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Study Hours */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>Study Commitment</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-500 block">Hrs / Day</span>
                  <input
                    id="study-hours-day-input"
                    type="number"
                    min="1"
                    max="12"
                    value={hoursPerDay}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 1;
                      setHoursPerDay(val);
                      setHoursPerWeek(val * 5);
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Hrs / Week</span>
                  <input
                    id="study-hours-week-input"
                    type="number"
                    min="2"
                    max="80"
                    value={hoursPerWeek}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 5;
                      setHoursPerWeek(val);
                      setHoursPerDay(Math.round(val / 5));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* Control 3: Deadline */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Deadline & Timeframe</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-500 block">Timeframe</span>
                  <select
                    value={timeframeWeeks}
                    onChange={(e) => setTimeframeWeeks(parseInt(e.target.value, 10))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-900"
                  >
                    <option value={2}>2 Weeks</option>
                    <option value={4}>4 Weeks</option>
                    <option value={8}>8 Weeks</option>
                    <option value={12}>12 Weeks</option>
                  </select>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Target Date</span>
                  <input
                    type="date"
                    value={deadlineDate}
                    onChange={(e) => setDeadlineDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-1.5 py-1.5 text-[11px] text-slate-900"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* DYNAMIC PROGRESS BAR & METRIC STATS BANNER */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Real-time Curriculum Progress</span>
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
                <span>{progressPercent}% Completed</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {completedTasksCount} of {totalTasksCount} Checklist Items Done
                </span>
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center min-w-[100px]">
              <span className="text-[10px] text-slate-500 block font-semibold">Hours Spent</span>
              <span className="text-sm font-bold text-[#4F46E5]">{completedHours} / {totalHours} hrs</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center min-w-[100px]">
              <span className="text-[10px] text-slate-500 block font-semibold">Study Streak</span>
              <span className="text-sm font-bold text-amber-600 flex items-center justify-center space-x-1">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span>5 Days</span>
              </span>
            </div>
          </div>
        </div>

        {/* PROGRESS BAR COMPONENT */}
        <div className="space-y-1.5">
          <div className="w-full h-3.5 bg-slate-100 border border-slate-200 rounded-full overflow-hidden p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-emerald-500 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 font-medium">
            <span>Start: Week 1</span>
            <span>Current Goal: {studyGoal.slice(0, 35)}...</span>
            <span>Target Deadline: {deadlineDate}</span>
          </div>
        </div>
      </div>

      {/* VIEW SWITCHER TABS (Daily, Weekly, Monthly, Checklist, Calendar) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200/80 p-2 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-1.5 overflow-x-auto custom-scrollbar p-1">
          {[
            { id: 'Daily', label: 'Daily Plan', icon: Clock },
            { id: 'Weekly', label: 'Weekly Modules', icon: BookOpen },
            { id: 'Monthly', label: 'Monthly Progress', icon: TrendingUp },
            { id: 'Checklist', label: 'Task Checklist', icon: CheckSquare, badge: `${completedTasksCount}/${totalTasksCount}` },
            { id: 'Calendar', label: 'Calendar View', icon: CalendarDays }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-select-${tab.id.toLowerCase()}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="text-xs text-slate-500 font-medium px-3 py-1">
          Target: <span className="text-[#4F46E5] font-bold">{hoursPerDay} hrs/day</span>
        </div>
      </div>

      {/* VIEW 1: DAILY PLAN */}
      {activeTab === 'Daily' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-[#4F46E5]" />
                  <span>Structured Daily Study Schedule</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Target: <strong className="text-slate-900">{hoursPerDay} Hours/Day</strong> across theory, coding exercises, system design, and project building.
                </p>
              </div>
              <span className="text-xs font-bold text-[#4F46E5] px-3 py-1 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-full">
                5 Active Study Days / Week
              </span>
            </div>

            {/* Daily Schedule Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyPlan.weeklyModules[0]?.dailyTasks.map((task, idx) => (
                <div 
                  key={idx}
                  className={`bg-slate-50 p-5 rounded-2xl border transition space-y-3 ${
                    task.completed ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#4F46E5]/10 text-[#4F46E5] font-bold text-xs uppercase border border-[#4F46E5]/20">
                        {task.day}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                        task.category === 'System Design' ? 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20' :
                        task.category === 'Hands-on Coding' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        task.category === 'Project Build' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                        'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20'
                      }`}>
                        {task.category || 'Core Study'}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-slate-500 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{task.durationMinutes} mins</span>
                    </span>
                  </div>

                  <h4 className={`font-bold text-sm leading-snug ${task.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {task.taskTitle}
                  </h4>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Week 1 Block #{idx + 1}</span>
                    <button
                      onClick={() => handleToggleTask(0, idx)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                        task.completed 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {task.completed ? <CheckCircle className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      <span>{task.completed ? 'Completed' : 'Mark Done'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: WEEKLY PLAN */}
      {activeTab === 'Weekly' && (
        <div className="space-y-6 animate-fadeIn">
          {studyPlan.weeklyModules.map((module, weekIdx) => (
            <div
              key={weekIdx}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20 uppercase tracking-wider">
                    Week {module.weekNumber} Curriculum
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-2">{module.theme}</h3>
                </div>

                <span className="text-xs text-slate-600 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200 font-medium max-w-md">
                  {module.summary}
                </span>
              </div>

              {/* Daily Tasks Checklist */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Daily Task Checklist
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {module.dailyTasks.map((task, taskIdx) => (
                    <div
                      key={taskIdx}
                      onClick={() => handleToggleTask(weekIdx, taskIdx)}
                      className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between space-x-3 ${
                        task.completed 
                          ? 'bg-emerald-50/50 border-emerald-200 text-slate-600' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80 text-slate-900'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {task.completed ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        )}
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">{task.day}</span>
                          <span className={`text-xs font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {task.taskTitle}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                        {task.durationMinutes}m
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestone Deliverable */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 pt-3">
                <span className="text-xs font-bold text-[#4F46E5] flex items-center space-x-1.5">
                  <Code className="w-3.5 h-3.5" />
                  <span>Weekly Milestone Deliverable:</span>
                </span>
                <p className="text-xs text-slate-700 font-medium">{module.weeklyMilestoneProject}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: MONTHLY PROGRESS */}
      {activeTab === 'Monthly' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <span>Monthly Career Milestones & Progress Projection</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  High-level strategic progression from core foundational knowledge to technical interview mastery.
                </p>
              </div>
              <span className="text-xs text-emerald-700 font-bold px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full">
                4-Month Master Projection
              </span>
            </div>

            <div className="space-y-4">
              {studyPlan.monthlyProgressSteps.map((step, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#4F46E5] text-white">
                        Month {step.monthNumber}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">{step.phaseTitle}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.focusGoals}</p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1 min-w-[200px]">
                    <span className="text-[10px] font-bold text-[#4F46E5] uppercase block">Target Milestone</span>
                    <span className="font-semibold text-slate-800 flex items-center space-x-1">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{step.expectedMilestone}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: TASK CHECKLIST */}
      {activeTab === 'Checklist' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <ListCheck className="w-5 h-5 text-[#4F46E5]" />
                  <span>Master Task Checklist ({completedTasksCount} / {totalTasksCount} Completed)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Click any checkbox to mark items completed and update your real-time progress bar.
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
                {(['All', 'Pending', 'Completed'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setChecklistFilter(filter)}
                    className={`px-3 py-1 rounded-lg font-bold transition ${
                      checklistFilter === filter 
                        ? 'bg-white text-slate-900 shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Checklist Items List */}
            <div className="space-y-2.5">
              {filteredTasks.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handleToggleTask(item.weekIdx, item.taskIdx)}
                  className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between space-x-4 ${
                    item.completed
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-600'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80 text-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    {item.completed ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Week {item.weekNumber} • {item.day}</span>
                        <span className="text-[10px] px-2 py-0.2 rounded bg-slate-200 text-slate-700 font-semibold">{item.category || 'Study'}</span>
                      </div>
                      <span className={`text-xs sm:text-sm font-semibold leading-snug ${item.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {item.taskTitle}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-medium text-slate-500 whitespace-nowrap bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {item.durationMinutes} mins
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 5: CALENDAR VIEW */}
      {activeTab === 'Calendar' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <CalendarDays className="w-5 h-5 text-[#4F46E5]" />
                  <span>Curriculum Calendar View</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Schedule distribution across the 4-week timeline. Click events to toggle status.
                </p>
              </div>

              <span className="text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full font-bold">
                Target Deadline: {deadlineDate}
              </span>
            </div>

            {/* Calendar Events Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {studyPlan.calendarEvents?.map((event) => (
                <div
                  key={event.id}
                  onClick={() => handleToggleCalendarEvent(event.id)}
                  className={`p-4 rounded-2xl border transition cursor-pointer space-y-2 ${
                    event.completed
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#4F46E5]">{event.date}</span>
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                      event.type === 'milestone' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {event.type}
                    </span>
                  </div>

                  <h4 className={`text-xs font-bold leading-snug ${event.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {event.title}
                  </h4>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{event.duration}</span>
                    <span className={`font-semibold ${event.completed ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {event.completed ? '✓ Done' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// Fallback Plan Generator
function getInitialFallbackPlan(
  roleName: string, 
  goalStr: string, 
  dailyHours: number, 
  weeklyHours: number,
  deadline: string
): StudyPlanResult {
  return {
    goal: goalStr,
    totalWeeks: 4,
    hoursPerDay: dailyHours,
    hoursPerWeek: weeklyHours,
    deadlineDate: deadline,
    weeklyModules: [
      {
        weekNumber: 1,
        theme: 'Core Fundamentals & Deep Architectural Concepts',
        summary: 'Establish solid theoretical knowledge in data structures, design patterns, and core language idioms.',
        weeklyMilestoneProject: 'Build a high-performance memory cache service with eviction policies.',
        dailyTasks: [
          { day: 'Day 1', taskTitle: 'Review Memory Management, Garbage Collection & Event Loop Execution', durationMinutes: dailyHours * 60, category: 'Core Study', completed: true },
          { day: 'Day 2', taskTitle: 'Master Hash Tables, Trie Trees, and Advanced Binary Heap Structures', durationMinutes: dailyHours * 60, category: 'Hands-on Coding', completed: true },
          { day: 'Day 3', taskTitle: 'Solve 3 LeetCode Medium Sliding Window & Two Pointer Algorithmic Problems', durationMinutes: dailyHours * 60, category: 'Hands-on Coding', completed: true },
          { day: 'Day 4', taskTitle: 'System Design Drills: Load Balancers, Reverse Proxies & CDN Caching Layers', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 5', taskTitle: 'Milestone Build: Implement In-Memory LRU/LFU Cache with TTL Eviction', durationMinutes: dailyHours * 60, category: 'Project Build', completed: false }
        ]
      },
      {
        weekNumber: 2,
        theme: 'System Design & Distributed Data Persistence',
        summary: 'Master relational vs NoSQL database trade-offs, indexing strategies, and event-driven microservices.',
        weeklyMilestoneProject: 'Design a scalable rate limiter microservice using Redis token bucket algorithm.',
        dailyTasks: [
          { day: 'Day 1', taskTitle: 'Deep Dive: Postgres B-Tree Indexes, Query Execution Plans & ACID Isolation', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 2', taskTitle: 'Distributed Systems: Sharding, Consistent Hashing & CAP Theorem Trade-offs', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 3', taskTitle: 'Asynchronous Architecture: Kafka & RabbitMQ Event Streams', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 4', taskTitle: 'System Design Drill: Architecting YouTube / Netflix Video Streaming', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 5', taskTitle: 'Milestone Build: Distributed Rate Limiter API with Express & Redis', durationMinutes: dailyHours * 60, category: 'Project Build', completed: false }
        ]
      },
      {
        weekNumber: 3,
        theme: 'Generative AI Integration & Modern Stack Mastery',
        summary: 'Learn AI SDKs (Gemini 2.5 Flash), Vector Databases, RAG pipelines, and full-stack performance.',
        weeklyMilestoneProject: 'Deploy a full-stack Gemini AI-powered search & chat assistant.',
        dailyTasks: [
          { day: 'Day 1', taskTitle: 'Integrate @google/genai SDK in Express Server-side Proxy Routes', durationMinutes: dailyHours * 60, category: 'Hands-on Coding', completed: false },
          { day: 'Day 2', taskTitle: 'Vector Embeddings, Cosine Similarity & Vector Search with Pinecone/Qdrant', durationMinutes: dailyHours * 60, category: 'Core Study', completed: false },
          { day: 'Day 3', taskTitle: 'RAG Pipeline Implementation: Document Chunking & Context Retrieval', durationMinutes: dailyHours * 60, category: 'Hands-on Coding', completed: false },
          { day: 'Day 4', taskTitle: 'Frontend Performance: React Fiber Tree, INP Metrics & Bundle Splitting', durationMinutes: dailyHours * 60, category: 'Core Study', completed: false },
          { day: 'Day 5', taskTitle: 'Milestone Build: AI-Powered Knowledge Base RAG Search Web App', durationMinutes: dailyHours * 60, category: 'Project Build', completed: false }
        ]
      },
      {
        weekNumber: 4,
        theme: 'Interview Mock Simulations & Salary Negotiation',
        summary: 'Fine-tune STAR behavioral narratives, conduct timed mock coding drills, and study compensation strategy.',
        weeklyMilestoneProject: 'Complete 3 full mock technical interview rounds with AI feedback.',
        dailyTasks: [
          { day: 'Day 1', taskTitle: 'Prepare 5 Polished STAR Behavioral Stories for Leadership & Conflict', durationMinutes: dailyHours * 60, category: 'Core Study', completed: false },
          { day: 'Day 2', taskTitle: 'Timed Coding Sprint: 2 Hard Algorithmic Questions in 45 Minutes', durationMinutes: dailyHours * 60, category: 'Hands-on Coding', completed: false },
          { day: 'Day 3', taskTitle: 'System Design Mock Interview: Design Uber / Ride Sharing Dispatch Engine', durationMinutes: dailyHours * 60, category: 'System Design', completed: false },
          { day: 'Day 4', taskTitle: 'Salary Negotiation Drills: Counter-offer scripts & equity evaluation', durationMinutes: dailyHours * 60, category: 'Core Study', completed: false },
          { day: 'Day 5', taskTitle: 'Final Milestone: Comprehensive AI Interview Readiness Scorecard Review', durationMinutes: dailyHours * 60, category: 'Project Build', completed: false }
        ]
      }
    ],
    monthlyProgressSteps: [
      { monthNumber: 1, phaseTitle: 'Month 1: Core Algorithms & System Fundamentals', focusGoals: 'Master foundational data structures, algorithmic complexity, and essential web architecture.', expectedMilestone: '100% LeetCode Medium solve rate & clean memory cache deliverable.' },
      { monthNumber: 2, phaseTitle: 'Month 2: Distributed Systems & Scalable Databases', focusGoals: 'Deep dive into database performance, caching strategies, and event-driven microservices.', expectedMilestone: 'Distributed Rate Limiter microservice live in container environment.' },
      { monthNumber: 3, phaseTitle: 'Month 3: Generative AI, RAG & Modern Full-Stack', focusGoals: 'Master Gemini API, vector search, React optimization, and cloud deployment pipelines.', expectedMilestone: 'Production RAG knowledge base web application published.' },
      { monthNumber: 4, phaseTitle: 'Month 4: STAR Interview Drills & Offer Negotiation', focusGoals: 'Ace technical and behavioral interview loops and negotiate top-tier compensation packages.', expectedMilestone: 'Strong Hire signal on AI mock interviews & offer negotiation strategy ready.' }
    ],
    calendarEvents: [
      { id: 'cal-1', date: 'Week 1 - Day 1', title: 'Memory Management & Event Loop Study', duration: `${dailyHours} hrs`, type: 'daily', completed: true },
      { id: 'cal-2', date: 'Week 1 - Day 5', title: 'Milestone Build: In-Memory LRU Cache', duration: `${dailyHours} hrs`, type: 'milestone', completed: false },
      { id: 'cal-3', date: 'Week 2 - Day 5', title: 'Milestone Build: Redis Rate Limiter API', duration: `${dailyHours} hrs`, type: 'milestone', completed: false },
      { id: 'cal-4', date: 'Week 3 - Day 5', title: 'Milestone Build: Gemini AI RAG App', duration: `${dailyHours} hrs`, type: 'milestone', completed: false },
      { id: 'cal-5', date: 'Week 4 - Day 5', title: 'Final AI Mock Interview Simulation', duration: `${dailyHours} hrs`, type: 'milestone', completed: false }
    ]
  };
}
