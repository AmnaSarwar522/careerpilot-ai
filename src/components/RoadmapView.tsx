import React, { useState } from 'react';
import { 
  MapPin, 
  Sparkles, 
  CheckCircle, 
  Circle, 
  Calendar, 
  Target, 
  BookOpen, 
  Briefcase, 
  Code, 
  Award,
  RefreshCw,
  ChevronRight,
  TrendingUp,
  Download
} from 'lucide-react';
import { CareerRoadmap, UserCareerProfile } from '../types';

interface RoadmapViewProps {
  userProfile: UserCareerProfile;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ userProfile }) => {
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<CareerRoadmap>({
    targetRole: userProfile.targetRole,
    industry: userProfile.targetIndustry,
    readinessScore: userProfile.readinessScore,
    estimatedMonthsToGoal: 6,
    keySkillsRequired: ['React 19', 'TypeScript', 'System Design', 'AI SDK Integration', 'Microservices', 'PostgreSQL'],
    phases: [
      {
        phaseTitle: 'Phase 1: Core Technical & Portfolio Foundation',
        timeframe: 'Months 1 - 2',
        focusArea: 'Close technical gaps and produce 1 production-ready full-stack AI project.',
        milestones: [
          {
            id: 'm1',
            title: 'Build a Full-Stack Generative AI SaaS App',
            description: 'Integrate Gemini API server-side with streaming responses, dark mode, and state management.',
            completed: true,
            category: 'Project'
          },
          {
            id: 'm2',
            title: 'Master Advanced TypeScript & React Performance',
            description: 'Learn custom hooks, memoization rules, and state machine architectures.',
            completed: true,
            category: 'Skill'
          },
          {
            id: 'm3',
            title: 'Optimize GitHub Profile & Public Readme',
            description: 'Publish live demo links, clean architecture diagrams, and test coverage metrics.',
            completed: false,
            category: 'Networking'
          }
        ],
        recommendedProjects: [
          'CareerPilot AI Navigator (Full-Stack Express + React + Gemini)',
          'High-Throughput Caching Microservice with Redis & Docker'
        ],
        keyResources: [
          'Full-stack System Design Fundamentals',
          'Google GenAI SDK Official TypeScript Best Practices'
        ]
      },
      {
        phaseTitle: 'Phase 2: ATS Resume Blitz & Recruiter Outreach',
        timeframe: 'Months 3 - 4',
        focusArea: 'Target top-tier startups, optimize resume ATS score, and initiate warm LinkedIn referrals.',
        milestones: [
          {
            id: 'm4',
            title: 'Achieve 85%+ Resume ATS Match Score',
            description: 'Use AI Resume Optimizer to rewrite experience bullet points with quantitative results.',
            completed: false,
            category: 'Skill'
          },
          {
            id: 'm5',
            title: 'Conduct 15 Warm Informational Interviews',
            description: 'Connect with engineering leads and alumni on LinkedIn using tailored intro templates.',
            completed: false,
            category: 'Networking'
          }
        ],
        recommendedProjects: [
          'Open-source contribution to React or GenAI repositories'
        ],
        keyResources: [
          'Cold Emailing Engineering Leads Framework',
          'Recruiter Headhunter Signals Checklist'
        ]
      },
      {
        phaseTitle: 'Phase 3: Interview Mastery & Salary Negotiation',
        timeframe: 'Months 5 - 6',
        focusArea: 'Pass technical interview loops and negotiate top 25th percentile offer.',
        milestones: [
          {
            id: 'm6',
            title: 'Complete 10 Mock STAR Interview Drills',
            description: 'Grade responses in Mock Studio to achieve 85+ committee scores.',
            completed: false,
            category: 'Skill'
          },
          {
            id: 'm7',
            title: 'Counter-Offer Salary Negotiation',
            description: 'Leverage rival offers or market benchmarks using Salary Strategist script.',
            completed: false,
            category: 'Certification'
          }
        ],
        recommendedProjects: [],
        keyResources: [
          'System Design Interview Primer',
          'Executive Compensation & Equity Calculator'
        ]
      }
    ]
  });

  const handleToggleMilestone = (phaseIdx: number, milestoneId: string) => {
    setRoadmap(prev => {
      const newPhases = [...prev.phases];
      const milestone = newPhases[phaseIdx].milestones.find(m => m.id === milestoneId);
      if (milestone) {
        milestone.completed = !milestone.completed;
      }
      return { ...prev, phases: newPhases };
    });
  };

  const handleGenerateRoadmap = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: userProfile.targetRole,
          experienceLevel: userProfile.experienceLevel,
          targetIndustry: userProfile.targetIndustry,
          currentSkills: userProfile.skills,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setRoadmap(data);
      } else {
        throw new Error(data.error || 'Failed to generate roadmap');
      }
    } catch (err: any) {
      console.error('Roadmap error:', err);
      alert(`Error generating roadmap: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>Personalized Career Navigator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            3-Phase Career Blueprint & Milestones
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Your customized execution timeline to reach <strong className="text-indigo-300">{roadmap.targetRole}</strong> in approximately {roadmap.estimatedMonthsToGoal} months.
          </p>
        </div>

        <button
          id="regenerate-roadmap-btn"
          onClick={handleGenerateRoadmap}
          disabled={loading}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-600/20 transition flex items-center space-x-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Architecting Roadmap...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Regenerate Custom Roadmap</span>
            </>
          )}
        </button>
      </div>

      {/* Target Skills Pills */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300 flex items-center space-x-2">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Key Competency Requirements for {roadmap.targetRole}:</span>
          </span>
          <span className="text-xs text-emerald-400 font-semibold">{roadmap.readinessScore}% Current Alignment</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {roadmap.keySkillsRequired.map((skill, i) => (
            <span 
              key={i} 
              className="text-xs px-3 py-1 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-medium"
            >
              ✓ {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline Phases */}
      <div className="space-y-6">
        {roadmap.phases.map((phase, phaseIdx) => (
          <div 
            key={phaseIdx}
            className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden"
          >
            {/* Phase Badge & Timeframe */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                  {phase.timeframe}
                </span>
                <h3 className="text-lg font-bold text-white mt-2">{phase.phaseTitle}</h3>
              </div>

              <div className="text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                Focus: <strong className="text-slate-200">{phase.focusArea}</strong>
              </div>
            </div>

            {/* Milestones Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Actionable Milestones
              </h4>

              <div className="space-y-2.5">
                {phase.milestones.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => handleToggleMilestone(phaseIdx, m.id)}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-start space-x-3.5 ${
                      m.completed 
                        ? 'bg-emerald-950/20 border-emerald-800/40 text-slate-300' 
                        : 'bg-slate-950/80 border-slate-800 hover:bg-slate-800/60 text-white'
                    }`}
                  >
                    <button className="mt-0.5 flex-shrink-0">
                      {m.completed ? (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500" />
                      )}
                    </button>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-semibold ${m.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                          {m.title}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                          {m.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects & Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              
              {/* Projects */}
              {phase.recommendedProjects?.length > 0 && (
                <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-indigo-400 flex items-center space-x-1.5">
                    <Code className="w-3.5 h-3.5" />
                    <span>Recommended Portfolio Projects:</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {phase.recommendedProjects.map((p, idx) => (
                      <li key={idx}>• {p}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Resources */}
              {phase.keyResources?.length > 0 && (
                <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-purple-400 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Curated Resources & Guides:</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {phase.keyResources.map((r, idx) => (
                      <li key={idx}>• {r}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
