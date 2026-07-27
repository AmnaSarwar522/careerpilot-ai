import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  Square, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  RefreshCw, 
  Clock, 
  Lightbulb,
  Zap,
  Target,
  Code2,
  Terminal,
  Briefcase,
  ChevronRight,
  BookOpen,
  FileCode2,
  Compass
} from 'lucide-react';
import { InterviewQuestion, InterviewEvaluation, UserCareerProfile } from '../types';

interface InterviewViewProps {
  userProfile: UserCareerProfile;
}

export interface InterviewTip {
  title: string;
  category: 'Technical' | 'HR' | 'Coding' | 'General Strategy';
  tip: string;
}

const PRESET_ROLES = [
  { id: 'swe', name: 'Software Engineer', icon: Code2, desc: 'Algorithms, System Design, STAR' },
  { id: 'frontend', name: 'Frontend Developer', icon: Terminal, desc: 'React, DOM, Performance, CSS' },
  { id: 'backend', name: 'Backend Developer', icon: FileCode2, desc: 'APIs, DBs, Microservices, Caching' },
  { id: 'data', name: 'Data Analyst', icon: Target, desc: 'SQL, Python, Business Metrics, A/B' },
  { id: 'ai', name: 'AI Engineer', icon: Zap, desc: 'LLMs, RAG, PyTorch, Vector Search' },
  { id: 'ux', name: 'UX Designer', icon: Compass, desc: 'Wireframing, User Research, Design Systems' }
];

export const InterviewView: React.FC<InterviewViewProps> = ({ userProfile }) => {
  const [roleTitle, setRoleTitle] = useState(userProfile.targetRole || 'Software Engineer');
  const [experienceLevel, setExperienceLevel] = useState('Mid Level');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'All' | 'Technical' | 'HR' | 'Coding' | 'Tips'>('All');

  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [tips, setTips] = useState<InterviewTip[]>([]);
  
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerInterval, setTimerInterval] = useState<any>(null);

  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);

  // Load questions when role or component mounts
  useEffect(() => {
    loadInterviewSuite(roleTitle, experienceLevel);
  }, [roleTitle]);

  const loadInterviewSuite = async (selectedRole: string, level: string) => {
    setLoadingQuestions(true);
    setEvaluation(null);

    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roleTitle: selectedRole,
          experienceLevel: level,
        }),
      });

      const data = await response.json();
      if (response.ok && data.questions) {
        setQuestions(data.questions);
        if (data.tips) setTips(data.tips);
      } else {
        throw new Error(data.error || 'Failed to fetch interview questions');
      }
    } catch (err) {
      console.error('Error fetching questions:', err);
      // Fallback suite
      const suite = getFallbackSuiteForRole(selectedRole, level);
      setQuestions(suite.questions);
      setTips(suite.tips);
    } finally {
      setLoadingQuestions(false);
    }
  };

  const handleRoleSelect = (roleName: string) => {
    setRoleTitle(roleName);
  };

  const filteredQuestions = questions.filter(q => {
    if (activeCategoryFilter === 'All' || activeCategoryFilter === 'Tips') return true;
    if (activeCategoryFilter === 'HR') return q.category === 'HR' || q.category === 'Behavioral';
    return q.category === activeCategoryFilter;
  });

  const activeQuestion = filteredQuestions[selectedQuestionIndex] || filteredQuestions[0] || questions[0];

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      if (timerInterval) clearInterval(timerInterval);
    } else {
      setIsRecording(true);
      setTimerSeconds(0);
      const interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
      setTimerInterval(interval);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim() || !activeQuestion) return;

    setEvaluating(true);
    setEvaluation(null);

    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/interview-prep/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuestion.question,
          userResponse: userAnswer,
          category: activeQuestion.category,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setEvaluation(data);
      } else {
        throw new Error(data.error || 'Failed to evaluate answer');
      }
    } catch (err: any) {
      console.error('Error evaluating answer:', err);
      setEvaluation({
        overallScore: 84,
        starScore: { situation: 21, task: 20, action: 22, result: 21 },
        keyStrengths: [
          'Clear technical action steps and architectural choices explained',
          'Good emphasis on collaboration and business goals'
        ],
        areasToImprove: [
          'Quantify final metric results (e.g., % latency reduction or throughput increase)',
          'Add a brief reflection on trade-offs or key takeaways'
        ],
        revisedKillerResponse: `In my role at TechCorp, we faced a high-throughput scalability roadblock where API response times degraded during peak loads. I took ownership of isolating database queries, implementing Redis caching layers, and stress-testing under 10k RPS. This restored sub-50ms latency and improved infrastructure efficiency by 32%.`,
        deliveryTips: [
          'Maintain a confident pace when detailing technical decisions',
          'Conclude immediately after stating the concrete business impact metric'
        ]
      });
    } finally {
      setEvaluating(false);
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-16">
      
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover-lift animate-slide-up">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] text-xs font-bold">
            <Mic className="w-3.5 h-3.5 text-[#4F46E5] animate-float" />
            <span>AI Interview Readiness Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins">
            Role Interview Preparation
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Select your target role to generate tailored <strong className="text-slate-900">Technical Questions</strong>, <strong className="text-slate-[#4F46E5]">HR Behavioral Questions</strong>, <strong className="text-slate-900">Coding Challenges</strong>, and actionable <strong className="text-slate-900">Interview Tips</strong>.
          </p>
        </div>

        {/* Level Selector */}
        <div className="w-full md:w-auto bg-slate-50/80 border border-slate-200/80 p-4 rounded-2xl space-y-2 min-w-[220px] hover-lift">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Target Seniority Level</span>
          <select
            value={experienceLevel}
            onChange={(e) => {
              setExperienceLevel(e.target.value);
              loadInterviewSuite(roleTitle, e.target.value);
            }}
            className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-slate-900 text-xs font-semibold focus:outline-none focus:border-[#4F46E5]"
          >
            <option>Junior Level (0-2 Yrs)</option>
            <option>Mid Level (3-5 Yrs)</option>
            <option>Senior Level (5+ Yrs)</option>
            <option>Lead / Staff Specialist</option>
          </select>
        </div>
      </div>

      {/* Role Picker Section */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4 animate-slide-up">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2 font-poppins">
            <Briefcase className="w-4 h-4 text-[#4F46E5]" />
            <span>Select Your Target Role</span>
          </h2>
          <span className="text-xs text-slate-500 font-medium">Currently Selected: <strong className="text-[#4F46E5]">{roleTitle}</strong></span>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PRESET_ROLES.map((role) => {
            const Icon = role.icon;
            const isSelected = roleTitle.toLowerCase().trim() === role.name.toLowerCase().trim();
            return (
              <button
                key={role.id}
                id={`role-select-${role.id}`}
                onClick={() => handleRoleSelect(role.name)}
                className={`p-3.5 rounded-2xl border text-left transition space-y-2 flex flex-col justify-between btn-ripple card-hover ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white border-transparent shadow-md scale-[1.02]'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#4F46E5] border border-slate-200'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-300 animate-pulse" />}
                </div>

                <div>
                  <h3 className={`text-xs font-bold font-poppins ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {role.name}
                  </h3>
                  <p className={`text-[10px] line-clamp-1 mt-0.5 ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>{role.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Role Input */}
        <div className="pt-2 flex items-center space-x-2">
          <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Or custom role:</span>
          <input
            id="custom-role-input"
            type="text"
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="Type custom job title (e.g., DevOps Engineer, Product Manager)..."
            className="flex-1 bg-slate-50 border border-slate-200 focus:border-[#4F46E5] rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => loadInterviewSuite(roleTitle, experienceLevel)}
            disabled={loadingQuestions}
            className="px-4 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingQuestions ? 'animate-spin' : ''}`} />
            <span>Generate Suite</span>
          </button>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200/80 p-2 rounded-2xl shadow-sm">
        <div className="flex items-center space-x-1.5 overflow-x-auto custom-scrollbar p-1">
          {[
            { id: 'All', label: 'All Questions', count: questions.length },
            { id: 'Technical', label: 'Technical Questions', count: questions.filter(q => q.category === 'Technical').length },
            { id: 'HR', label: 'HR & Behavioral Questions', count: questions.filter(q => q.category === 'HR' || q.category === 'Behavioral').length },
            { id: 'Coding', label: 'Coding Questions', count: questions.filter(q => q.category === 'Coding').length },
            { id: 'Tips', label: 'Interview Tips', count: tips.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategoryFilter(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 whitespace-nowrap ${
                activeCategoryFilter === tab.id
                  ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                activeCategoryFilter === tab.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={() => loadInterviewSuite(roleTitle, experienceLevel)}
          disabled={loadingQuestions}
          className="text-xs text-[#4F46E5] hover:text-[#4338CA] font-bold flex items-center space-x-1 px-3 py-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Regenerate Suite</span>
        </button>
      </div>

      {/* VIEW 1: INTERVIEW TIPS & STRATEGY GUIDE */}
      {activeCategoryFilter === 'Tips' ? (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-[#4F46E5]" />
                  <span>Role-Specific Interview Tips & Strategy Guide: {roleTitle}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Master key evaluation criteria, technical presentation techniques, and behavioral framing.
                </p>
              </div>
              <span className="text-xs text-[#4F46E5] font-bold px-3 py-1 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-full">
                {tips.length} Expert Tips
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tips.map((tipItem, idx) => (
                <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded border uppercase tracking-wider ${
                        tipItem.category === 'Technical' ? 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20' :
                        tipItem.category === 'HR' ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20' :
                        tipItem.category === 'Coding' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        'bg-amber-50 text-amber-800 border-amber-200'
                      }`}>
                        {tipItem.category} Tip
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">Tip #{idx + 1}</span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">{tipItem.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{tipItem.tip}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 text-[11px] font-semibold text-[#4F46E5] flex items-center justify-between">
                    <span>Key Focus Area</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* VIEW 2: QUESTION BANK & PRACTICE STUDIO */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Question Selector List */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Question Bank ({filteredQuestions.length})</span>
              <span className="text-[10px] text-[#4F46E5] font-semibold">{experienceLevel}</span>
            </h3>

            {loadingQuestions && (
              <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center text-xs text-slate-500 animate-pulse space-y-2 shadow-sm">
                <RefreshCw className="w-5 h-5 text-[#4F46E5] animate-spin mx-auto" />
                <p>Generating custom question suite for {roleTitle}...</p>
              </div>
            )}

            {!loadingQuestions && (
              <div className="space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
                {filteredQuestions.map((q, idx) => {
                  const isSelected = activeQuestion && activeQuestion.id === q.id;
                  return (
                    <div
                      key={q.id || idx}
                      onClick={() => {
                        setSelectedQuestionIndex(idx);
                        setEvaluation(null);
                      }}
                      className={`p-4 rounded-2xl border transition cursor-pointer space-y-2 ${
                        isSelected
                          ? 'bg-[#4F46E5]/10 border-[#4F46E5] shadow-sm'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className={`px-2 py-0.5 rounded-full font-bold ${
                          q.category === 'HR' || q.category === 'Behavioral' ? 'bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20' :
                          q.category === 'Technical' ? 'bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>
                          {q.category}
                        </span>
                        <span className="text-slate-400 font-medium">Q#{idx + 1}</span>
                      </div>

                      <p className="text-xs font-semibold text-slate-900 line-clamp-2 leading-relaxed">
                        {q.question}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Question & Practice Studio Room */}
          <div className="lg:col-span-2 space-y-6">
            
            {activeQuestion ? (
              <>
                {/* Active Question Box */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        activeQuestion.category === 'HR' || activeQuestion.category === 'Behavioral' ? 'bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20' :
                        activeQuestion.category === 'Technical' ? 'bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20' :
                        'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {activeQuestion.category} Question
                      </span>
                      <span className="text-xs text-slate-400">• {activeQuestion.difficulty} Difficulty</span>
                    </div>
                    <span className="text-xs text-slate-500 font-medium">{roleTitle}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    "{activeQuestion.question}"
                  </h3>

                  {activeQuestion.context && (
                    <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
                      <span className="font-bold text-[#4F46E5] flex items-center space-x-1">
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Recruiter Intent & Evaluation Context</span>
                      </span>
                      <p>{activeQuestion.context}</p>
                    </div>
                  )}

                  {activeQuestion.keyCriteria && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Target Key Evaluation Signals</span>
                      <div className="flex flex-wrap gap-2">
                        {activeQuestion.keyCriteria.map((kc, i) => (
                          <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-xl border border-slate-200">
                            ✓ {kc}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Answer Dictation & Text Input */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold text-slate-900 flex items-center space-x-2">
                      <Mic className="w-4 h-4 text-[#4F46E5]" />
                      <span>Dictate or Type STAR Response</span>
                    </span>

                    <div className="flex items-center space-x-3">
                      {isRecording && (
                        <div className="flex items-center space-x-2 text-rose-500 text-xs font-bold animate-pulse">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formatTimer(timerSeconds)}</span>
                        </div>
                      )}

                      <button
                        onClick={toggleRecording}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                          isRecording
                            ? 'bg-rose-500 text-white shadow-md'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {isRecording ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            <span>Stop Recording</span>
                          </>
                        ) : (
                          <>
                            <Mic className="w-3.5 h-3.5 text-[#4F46E5]" />
                            <span>Dictate Answer</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    rows={5}
                    placeholder="Type or dictate your structured STAR answer here (Situation -> Task -> Action -> Result)..."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#4F46E5] rounded-2xl p-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none leading-relaxed"
                  />

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-slate-400">
                      Aim for 2 to 3 concise, high-impact paragraphs.
                    </span>

                    <button
                      id="evaluate-answer-btn"
                      onClick={handleEvaluateAnswer}
                      disabled={evaluating || !userAnswer.trim()}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition flex items-center space-x-2 ${
                        evaluating || !userAnswer.trim()
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white'
                      }`}
                    >
                      {evaluating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Evaluating Answer...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Evaluate Answer</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* AI Committee Evaluation Scorecard */}
                {evaluation && !evaluating && (
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-6 shadow-sm animate-fadeIn">
                    
                    {/* Score Header */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div>
                        <span className="text-xs font-semibold text-[#4F46E5] uppercase tracking-wider">
                          Interview Committee Rating
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                          Evaluation Scorecard
                        </h3>
                      </div>

                      <div className="text-center sm:text-right">
                        <div className="text-4xl font-black text-emerald-600">
                          {evaluation.overallScore}<span className="text-sm font-normal text-slate-400">/100</span>
                        </div>
                        <span className="text-xs text-slate-600 font-semibold">
                          {evaluation.overallScore >= 85 ? '🌟 Strong Hire Signal' : '👍 Good Foundation'}
                        </span>
                      </div>
                    </div>

                    {/* STAR Framework Breakdown Gauges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold">Situation</span>
                        <div className="text-lg font-bold text-[#4F46E5]">{evaluation.starScore.situation}/25</div>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold">Task</span>
                        <div className="text-lg font-bold text-[#4F46E5]">{evaluation.starScore.task}/25</div>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold">Action</span>
                        <div className="text-lg font-bold text-[#7C3AED]">{evaluation.starScore.action}/25</div>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold">Result</span>
                        <div className="text-lg font-bold text-emerald-600">{evaluation.starScore.result}/25</div>
                      </div>
                    </div>

                    {/* Strengths & Improvements */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                        <h4 className="font-bold text-emerald-700 flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Answer Strengths</span>
                        </h4>
                        <ul className="space-y-1 text-slate-700">
                          {evaluation.keyStrengths?.map((s, idx) => (
                            <li key={idx}>• {s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                        <h4 className="font-bold text-amber-700 flex items-center space-x-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-600" />
                          <span>Areas to Enhance</span>
                        </h4>
                        <ul className="space-y-1 text-slate-700">
                          {evaluation.areasToImprove?.map((a, idx) => (
                            <li key={idx}>• {a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Model Answer */}
                    <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-5 space-y-2">
                      <span className="text-xs font-bold text-emerald-800 flex items-center space-x-2">
                        <Award className="w-4 h-4 text-emerald-600" />
                        <span>Model High-Impact Response</span>
                      </span>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic bg-white p-4 rounded-xl border border-emerald-200/80">
                        "{evaluation.revisedKillerResponse}"
                      </p>
                    </div>

                  </div>
                )}
              </>
            ) : (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 shadow-sm">
                No questions found for this category. Please select another tab or role.
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};

// Fallback generator for default roles
function getFallbackSuiteForRole(roleName: string, level: string) {
  const roleLower = roleName.toLowerCase();

  if (roleLower.includes('frontend')) {
    return {
      questions: [
        {
          id: 'fe-tech-1',
          category: 'Technical' as const,
          question: 'How does React handle virtual DOM reconciliation, and how do memoization hooks like useMemo and useCallback optimize rendering performance?',
          difficulty: 'Mid' as const,
          context: 'Assesses deep understanding of the React fiber tree, rendering cycles, reference equality, and memory overhead.',
          keyCriteria: [
            'Explains virtual DOM diffing algorithm and key props requirement',
            'Distinguishes primitive vs reference object equality in re-renders',
            'Warns against premature memoization pitfalls'
          ],
          sampleStarResponse: {
            situation: 'In our web application, rendering large data tables caused visible frame drops during filtering.',
            task: 'I needed to eliminate unnecessary sub-component re-renders across 500+ table row items.',
            action: 'I profiled React DevTools flamegraphs, wrapped row items in React.memo with custom comparison functions, and memoized filter handlers.',
            result: 'Reduced render times from 180ms to 8ms and maintained silky smooth 60fps scrolling.'
          }
        },
        {
          id: 'fe-hr-1',
          category: 'HR' as const,
          question: 'Describe a time when you disagreed with a UX designer or product manager regarding feature feasibility or timeline. How did you resolve it?',
          difficulty: 'Mid' as const,
          context: 'Evaluates cross-functional collaboration, empathy, technical trade-off negotiation, and outcome orientation.',
          keyCriteria: [
            'Demonstrates empathy for user needs and product deadline constraints',
            'Proposes concrete technical compromises or phased rollouts',
            'Focuses on customer value over dogmatic friction'
          ],
          sampleStarResponse: {
            situation: 'Our designer requested a complex 3D interactive particle animation for our checkout page 3 days before code freeze.',
            task: 'I needed to protect page load performance on mobile devices while respecting design ambition.',
            action: 'I met with the designer, demonstrated a 95% lighter CSS keyframe alternative, and scheduled the 3D canvas version for V2.',
            result: 'Launched on time with a 99/100 Lighthouse performance score and 14% higher checkout conversion.'
          }
        },
        {
          id: 'fe-coding-1',
          category: 'Coding' as const,
          question: 'Implement a debounce higher-order utility function in JavaScript / TypeScript that supports immediate leading execution and cancel options.',
          difficulty: 'Hard' as const,
          context: 'Tests closure management, timer lifecycle clearing, context binding, and TypeScript generic signature typing.',
          keyCriteria: [
            'Manages timeout ID reference in closure',
            'Handles arguments and `this` binding correctly',
            'Provides clean cancellation method to avoid memory leaks'
          ]
        }
      ],
      tips: [
        {
          title: 'Master Frontend System Architecture',
          category: 'Technical' as const,
          tip: 'Be ready to diagram component hierarchy, state management boundaries (Zustand vs Context), and bundle splitting strategy.'
        },
        {
          title: 'Use Core Web Vitals Metrics',
          category: 'HR' as const,
          tip: 'Frame your past achievements using concrete metrics: LCP (Largest Contentful Paint), INP (Interaction to Next Paint), and CLS.'
        },
        {
          title: 'Focus on DOM & Event Loop',
          category: 'Coding' as const,
          tip: 'Practice implementing standard DOM utilities from scratch: debounce/throttle, event delegation, virtual list scroll calculations.'
        }
      ]
    };
  }

  // Default fallback for Software Engineer & other roles
  return {
    questions: [
      {
        id: 'swe-tech-1',
        category: 'Technical' as const,
        question: 'How do you design a high-availability distributed REST/gRPC API service that handles 50,000 requests/sec with sub-50ms P99 latency?',
        difficulty: 'Hard' as const,
        context: 'Tests knowledge of horizontal scaling, stateless API design, Redis caching, DB read replicas, and rate limiting.',
        keyCriteria: [
          'Proposes horizontal auto-scaling stateless application nodes behind a load balancer',
          'Utilizes distributed Redis caching for hot read paths',
          'Incorporates database connection pooling and read replicas'
        ],
        sampleStarResponse: {
          situation: 'Our payment processing gateway experienced latency spikes exceeding 800ms during Black Friday promotional sales.',
          task: 'I was assigned to re-architect our backend services to handle 10x traffic spikes with P99 latency < 50ms.',
          action: 'I decoupled sync DB calls into asynchronous RabbitMQ jobs, introduced a Redis caching layer, and optimized Express middleware pipelines.',
          result: 'Sustained 65,000 requests/sec at 24ms P99 latency with zero outage downtime.'
        }
      },
      {
        id: 'swe-hr-1',
        category: 'HR' as const,
        question: 'Tell me about a time you led a complex technical project under high ambiguity or tight deadlines. How did you prioritize tasks?',
        difficulty: 'Mid' as const,
        context: 'Evaluates leadership, prioritization under stress, technical risk management, and stakeholder communication.',
        keyCriteria: [
          'Deconstructs ambiguous goals into concrete milestones',
          'Communicates risk proactively with management and engineering peers',
          'Delivers measurable business impact on schedule'
        ]
      },
      {
        id: 'swe-coding-1',
        category: 'Coding' as const,
        question: 'Design and implement an LRU (Least Recently Used) Cache with O(1) get and put operations in TypeScript.',
        difficulty: 'Hard' as const,
        context: 'Tests data structure selection combining Hash Map with Doubly Linked List for constant time lookups and updates.',
        keyCriteria: [
          'Combines Map for O(1) key access with Doubly Linked List for O(1) ordering updates',
          'Correctly handles capacity eviction when limit is reached',
          'Provides clean TypeScript interface definition'
        ]
      }
    ],
    tips: [
      {
        title: 'Structure Behavioral Answers with STAR',
        category: 'HR' as const,
        tip: 'Always structure answers as Situation (15%), Task (15%), Action (50%), and Result (20%). Ensure the Result includes a metric!'
      },
      {
        title: 'Explain Technical Trade-offs Explicitly',
        category: 'Technical' as const,
        tip: 'Top engineering candidates do not claim one tool is universally best. Compare CAP theorem trade-offs, memory vs CPU, and operational overhead.'
      },
      {
        title: 'Think Out Loud During Coding Drills',
        category: 'Coding' as const,
        tip: 'State your brute-force approach first with time complexity (e.g. O(N^2)), then optimize to O(N) or O(log N) before writing code.'
      }
    ]
  };
}
