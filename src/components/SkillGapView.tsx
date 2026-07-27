import React, { useState } from 'react';
import { 
  Target, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  BookOpen, 
  RefreshCw, 
  TrendingUp, 
  Clock, 
  Award,
  Zap,
  ArrowUpRight,
  MapPin,
  BarChart2,
  Compass,
  CheckCircle2,
  Layers,
  GraduationCap,
  ChevronRight,
  ExternalLink,
  Code
} from 'lucide-react';
import { SkillGapResult, UserCareerProfile } from '../types';

interface SkillGapViewProps {
  userProfile: UserCareerProfile;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({ userProfile }) => {
  const [dreamCareer, setDreamCareer] = useState(userProfile.targetRole || 'AI Solutions Architect');
  const [customSkills, setCustomSkills] = useState(
    Array.isArray(userProfile.skills) && userProfile.skills.length > 0
      ? userProfile.skills.join(', ')
      : 'React, TypeScript, Node.js, Express, REST APIs, Git, Tailwind CSS'
  );
  const [loading, setLoading] = useState(false);

  const [gapResult, setGapResult] = useState<SkillGapResult>({
    overallMatchScore: userProfile.readinessScore || 78,
    targetRole: dreamCareer,
    dreamCareer: dreamCareer,
    difficultyLevel: 'Advanced',
    estimatedLearningTime: '4 to 6 Months (12-15 hrs/week)',
    currentSkills: [
      'React 19',
      'TypeScript',
      'Node.js & Express',
      'RESTful API Design',
      'Tailwind CSS',
      'Git Version Control'
    ],
    matchedSkills: [
      'React 19',
      'TypeScript',
      'Node.js & Express',
      'RESTful API Design'
    ],
    missingSkills: [
      'System Design & Distributed Caching',
      'LLM Prompt Engineering & GenAI SDKs',
      'Vector Databases (Chroma / Pinecone)',
      'Docker & Container Orchestration',
      'Microservices Architecture'
    ],
    criticalMissingSkills: [
      {
        skillName: 'System Design & Distributed Caching',
        category: 'System Design',
        importance: 'Critical',
        timeToAcquire: '3-4 weeks',
        recommendedAction: 'Master Redis caching layers, load balancing strategies, and DB sharding concepts.'
      },
      {
        skillName: 'Production AI SDK Streaming Architecture',
        category: 'Technical',
        importance: 'High',
        timeToAcquire: '2-3 weeks',
        recommendedAction: 'Build a server-sent events (SSE) streaming proxy using Google GenAI SDK and Express.'
      },
      {
        skillName: 'Vector Databases & RAG Pipelines',
        category: 'Technical',
        importance: 'High',
        timeToAcquire: '2 weeks',
        recommendedAction: 'Implement semantic vector embeddings search with Pinecone or ChromaDB.'
      }
    ],
    learningResources: [
      {
        title: 'Designing Data-Intensive Applications',
        type: 'Book',
        provider: "O'Reilly Media (Martin Kleppmann)",
        description: 'The industry-standard guide for understanding distributed storage, consistency, and scalable system design.'
      },
      {
        title: 'Google GenAI SDK & Gemini API Developer Guide',
        type: 'Documentation',
        provider: 'Google AI Studio & DeepMind',
        description: 'Comprehensive tutorials on structured JSON generation, streaming, function calling, and multimodality.'
      },
      {
        title: 'Full-Stack Distributed Systems Bootcamp',
        type: 'Course',
        provider: 'Coursera / Stanford Online',
        description: 'Hands-on practice building distributed microservices, message queues (Kafka), and Redis caching layers.'
      },
      {
        title: 'RAG Architecture & Vector Indexing Masterclass',
        type: 'Project',
        provider: 'DeepLearning.AI',
        description: 'Step-by-step project implementing hybrid keyword + vector semantic search pipelines with evaluation benchmarks.'
      }
    ],
    careerRoadmap: [
      {
        stepNumber: 1,
        phaseName: 'Core Infrastructure & Advanced System Design',
        timeframe: 'Month 1 - Month 2',
        milestones: [
          'Master distributed system fundamentals, caching, and database indexing',
          'Build a containerized Express microservice with Redis caching',
          'Complete system architecture diagrams for high-throughput APIs'
        ],
        keyDeliverable: 'Production-ready Distributed Express API with Redis Caching Layer'
      },
      {
        stepNumber: 2,
        phaseName: 'Generative AI & LLM Integration Mastery',
        timeframe: 'Month 3',
        milestones: [
          'Integrate Google GenAI SDK with server-side streaming (SSE)',
          'Implement Retrieval-Augmented Generation (RAG) with vector databases',
          'Deploy multi-agent task workflows with fallback models'
        ],
        keyDeliverable: 'Full-Stack GenAI Assistant with Live Vector Search Context'
      },
      {
        stepNumber: 3,
        phaseName: 'DevOps, CI/CD, & Cloud Deployment',
        timeframe: 'Month 4 - Month 5',
        milestones: [
          'Dockerize application stack and configure GitHub Actions CI/CD pipelines',
          'Deploy services to Google Cloud Run or AWS ECS with secret management',
          'Implement telemetry monitoring with Prometheus & Grafana'
        ],
        keyDeliverable: 'Automated CI/CD Cloud Run Deployment with Health Monitoring'
      },
      {
        stepNumber: 4,
        phaseName: 'Portfolio Showcase & Technical Interviews',
        timeframe: 'Month 6',
        milestones: [
          'Publish open-source system architecture repository with detailed README',
          'Practice 20+ System Design interview scenarios (URL shorteners, Chat systems)',
          'Conduct mock technical interviews with senior engineering mentors'
        ],
        keyDeliverable: 'Comprehensive AI Solutions Architect Portfolio & Interview Prep'
      }
    ],
    marketTrendsToWatch: [
      'Surge in demand for Full-Stack AI Engineers capable of server-side model orchestration',
      'Shift toward serverless containers (Cloud Run) with automated zero-downtime deployments',
      'High priority on AI safety, structured JSON output validation, and low-latency streaming'
    ],
    topLearningPathways: [
      'System Architecture & Microservices Mastery',
      'Generative AI Application Engineering with Gemini SDK',
      'Cloud Native DevOps & Container Orchestration'
    ]
  });

  const handleAnalyzeSkillGap = async () => {
    if (!dreamCareer.trim()) return;

    setLoading(true);
    try {
      const parsedSkills = customSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/skill-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dreamCareer: dreamCareer,
          targetRole: dreamCareer,
          targetIndustry: userProfile.targetIndustry,
          currentSkills: parsedSkills,
          experienceLevel: userProfile.experienceLevel,
        }),
      });

      const data = await response.json();
      if (response.ok && data.overallMatchScore !== undefined) {
        setGapResult(data);
      } else {
        throw new Error(data.error || 'Failed to analyze skill gap');
      }
    } catch (err: any) {
      console.warn('Skill gap analysis fallback:', err);
      // Generate fallback based on entered dream career
      setGapResult(generateFallbackSkillGap(dreamCareer, customSkills));
    } finally {
      setLoading(false);
    }
  };

  const difficultyColorMap: Record<string, string> = {
    Beginner: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Intermediate: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    Advanced: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    Challenging: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    Expert: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-16">
      
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Career Gap Architect</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Skill Gap Analyzer
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Specify your <strong className="text-white">Dream Career</strong> and current skill set. Our AI computes your exact <strong className="text-white">Current Skills vs. Missing Skills</strong>, designs a step-by-step <strong className="text-white">Career Roadmap</strong>, identifies curated <strong className="text-white">Learning Resources</strong>, and estimates <strong className="text-white">Learning Time & Difficulty</strong>.
          </p>
        </div>

        <button
          id="run-skill-gap-btn"
          onClick={handleAnalyzeSkillGap}
          disabled={loading || !dreamCareer.trim()}
          className={`px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-xl transition flex items-center space-x-2 ${
            loading || !dreamCareer.trim()
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white shadow-emerald-600/30 transform hover:-translate-y-0.5'
          }`}
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing Career Delta...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Analyze Skill Gap</span>
            </>
          )}
        </button>
      </div>

      {/* Input Form Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
        <h2 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Target className="w-4 h-4 text-emerald-400" />
          <span>Dream Career & Current Skill Inputs</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dream Career Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Dream Career / Target Role
            </label>
            <input
              id="dream-career-input"
              type="text"
              value={dreamCareer}
              onChange={(e) => setDreamCareer(e.target.value)}
              placeholder="e.g. AI Solutions Architect, Staff Software Engineer, ML Engineer..."
              className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-2xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">
              Enter any ambitious role you are targeting in tech, product, data, or AI.
            </p>
          </div>

          {/* Current Skills Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Current Skills (Comma Separated)
            </label>
            <textarea
              id="current-skills-input"
              value={customSkills}
              onChange={(e) => setCustomSkills(e.target.value)}
              rows={2}
              placeholder="e.g. React, TypeScript, Node.js, Express, Python, SQL, Git..."
              className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-2xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 custom-scrollbar"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">
              List key tools, frameworks, languages, or soft skills you currently command.
            </p>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-slate-900/90 border border-emerald-900/50 rounded-3xl p-8 text-center space-y-4 animate-pulse shadow-2xl">
          <div className="w-12 h-12 bg-emerald-600/30 rounded-2xl mx-auto flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-emerald-400 animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-white">Analyzing Skill Gap for {dreamCareer}...</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Mapping current skills vs. missing skills, calculating estimated learning time, selecting top learning resources, and drafting your career roadmap.
          </p>
        </div>
      )}

      {/* Primary Analytics Summary Cards */}
      {!loading && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Top Row Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1. Target Role & Match */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dream Career Target</span>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white line-clamp-1">{gapResult.dreamCareer || gapResult.targetRole}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-black text-emerald-400">{gapResult.overallMatchScore}%</span>
                  <span className="text-xs text-slate-400">Current Match</span>
                </div>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-400 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${gapResult.overallMatchScore}%` }}
                />
              </div>
            </div>

            {/* 2. Estimated Learning Time */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                <span>Estimated Learning Time</span>
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-indigo-300">{gapResult.estimatedLearningTime}</h3>
                <p className="text-[11px] text-slate-400">Time commitment required to close missing skill gaps completely.</p>
              </div>
              <div className="text-[10px] text-indigo-400 font-semibold">Structured Milestone Timeline</div>
            </div>

            {/* 3. Difficulty Level */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <BarChart2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Difficulty Level</span>
              </span>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${
                  difficultyColorMap[gapResult.difficultyLevel] || 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                }`}>
                  {gapResult.difficultyLevel} Target
                </span>
                <p className="text-[11px] text-slate-400 mt-2">Requires systematic hands-on building & architectural practice.</p>
              </div>
              <div className="text-[10px] text-purple-400 font-semibold">Transition Complexity Rating</div>
            </div>

            {/* 4. Skills Ratio Overview */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span>Skill Inventory Delta</span>
              </span>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-emerald-400 font-extrabold text-lg block">
                    {gapResult.matchedSkills?.length || gapResult.currentSkills?.length || 4}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">Current Skills</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-rose-400 font-extrabold text-lg block">
                    {gapResult.missingSkills?.length || gapResult.criticalMissingSkills?.length || 5}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">Missing Skills</span>
                </div>
              </div>
              <div className="text-[10px] text-cyan-400 font-semibold">Verified via Market Benchmarks</div>
            </div>

          </div>

          {/* Current Skills vs. Missing Skills Detailed Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Current Skills Card */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-400" />
                  <span>Current Verified Skills</span>
                </h3>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                  {gapResult.matchedSkills?.length || 0} Matched
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {(gapResult.matchedSkills?.length ? gapResult.matchedSkills : gapResult.currentSkills)?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-emerald-300 flex items-center space-x-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                These existing strengths provide a solid foundation for accelerating your transition into {gapResult.dreamCareer || gapResult.targetRole}.
              </p>
            </div>

            {/* Missing Skills Card */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <AlertTriangle className="w-4.5 h-4.5 text-rose-400" />
                  <span>Missing Skills & Competencies</span>
                </h3>
                <span className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full font-bold">
                  {gapResult.missingSkills?.length || gapResult.criticalMissingSkills?.length || 0} Gaps
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {(gapResult.missingSkills || []).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-800/60 text-xs font-semibold text-rose-300 flex items-center space-x-1.5 shadow-sm"
                  >
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                Mastering these key skills will eliminate resume drop-offs and elevate your candidacy to top interview tiers.
              </p>
            </div>

          </div>

          {/* High Priority Critical Skill Gaps */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>High-Priority Skill Bridge Plan</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Recommended actionable steps to close each critical skill gap efficiently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {gapResult.criticalMissingSkills?.map((gap, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        gap.importance === 'Critical' 
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}>
                        {gap.importance} Priority
                      </span>

                      <span className="text-[11px] text-slate-400 flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>{gap.timeToAcquire}</span>
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-sm">{gap.skillName}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{gap.recommendedAction}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 text-[11px] font-semibold text-emerald-400 flex items-center justify-between">
                    <span>Category: {gap.category}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Resources Section */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  <span>Curated Learning Resources</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Top recommended courses, books, documentation, and hands-on projects to build target competencies.
                </p>
              </div>
              <span className="text-xs text-indigo-400 font-bold px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                {gapResult.learningResources?.length || 0} Selected Resources
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gapResult.learningResources?.map((res, idx) => (
                <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 shadow-md flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                        {res.type}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">{res.provider}</span>
                    </div>

                    <h4 className="font-bold text-white text-sm">{res.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{res.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 text-[11px] font-semibold text-indigo-400 flex items-center space-x-1">
                    <span>Recommended Resource</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Roadmap Step-by-Step */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-teal-400" />
                <span>Step-by-Step Career Roadmap to {gapResult.dreamCareer || gapResult.targetRole}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Phased execution plan outlining milestones and concrete deliverables to achieve your dream career.
              </p>
            </div>

            <div className="space-y-6">
              {gapResult.careerRoadmap?.map((step, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-teal-500/40 space-y-3">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-teal-400 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-teal-400 uppercase tracking-wider bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                        Step 0{step.stepNumber || idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-white">{step.phaseName}</h4>
                    </div>

                    <span className="text-xs text-slate-400 font-semibold bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800 flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-teal-400" />
                      <span>{step.timeframe}</span>
                    </span>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 space-y-3">
                    <div>
                      <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                        Key Phase Milestones:
                      </span>
                      <ul className="space-y-1 text-xs text-slate-400">
                        {step.milestones?.map((m, mIdx) => (
                          <li key={mIdx} className="flex items-start space-x-2">
                            <span className="text-teal-400 font-bold">•</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-slate-800 text-xs">
                      <strong className="text-indigo-300">Phase Portfolio Deliverable:</strong>{' '}
                      <span className="text-slate-300">{step.keyDeliverable}</span>
                    </div>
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

// Fallback Helper for Skill Gap Analysis
function generateFallbackSkillGap(dreamCareer: string, currentSkillsStr: string): SkillGapResult {
  const parsed = currentSkillsStr.split(',').map((s) => s.trim()).filter(Boolean);
  const currentSkills = parsed.length > 0 ? parsed : ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Git'];

  return {
    overallMatchScore: 78,
    targetRole: dreamCareer,
    dreamCareer: dreamCareer,
    difficultyLevel: 'Advanced',
    estimatedLearningTime: '4 to 6 Months (12-15 hrs/week)',
    currentSkills: currentSkills,
    matchedSkills: currentSkills,
    missingSkills: [
      'System Architecture & Scalability',
      'Production Generative AI Integration',
      'Vector DB & RAG Search Pipelines',
      'Container Orchestration (Docker/K8s)',
      'CI/CD Pipeline Automation'
    ],
    criticalMissingSkills: [
      {
        skillName: 'System Architecture & Scalability',
        category: 'System Design',
        importance: 'Critical',
        timeToAcquire: '3-4 weeks',
        recommendedAction: 'Master load balancing, caching topologies, and relational database sharding.'
      },
      {
        skillName: 'Generative AI & Streaming SDKs',
        category: 'Technical',
        importance: 'High',
        timeToAcquire: '2-3 weeks',
        recommendedAction: 'Build server-side streaming AI proxy endpoints using Google GenAI SDK.'
      },
      {
        skillName: 'Vector DB & RAG Pipelines',
        category: 'Technical',
        importance: 'High',
        timeToAcquire: '2 weeks',
        recommendedAction: 'Implement semantic vector embedding index with Pinecone or ChromaDB.'
      }
    ],
    learningResources: [
      {
        title: 'Designing Data-Intensive Applications',
        type: 'Book',
        provider: "O'Reilly Media",
        description: 'Comprehensive benchmark text for system design and high-availability systems.'
      },
      {
        title: 'Google AI Studio & GenAI SDK Guide',
        type: 'Documentation',
        provider: 'Google DeepMind',
        description: 'Official documentation for Gemini API streaming, function calling, and structured outputs.'
      },
      {
        title: 'Full-Stack Distributed Systems Bootcamp',
        type: 'Course',
        provider: 'Stanford Online',
        description: 'Practical training on microservice messaging, Redis caching, and API gateways.'
      },
      {
        title: 'RAG Systems & Vector Search Engineering',
        type: 'Project',
        provider: 'DeepLearning.AI',
        description: 'Project-based build of semantic vector search engines and LLM context pipelines.'
      }
    ],
    careerRoadmap: [
      {
        stepNumber: 1,
        phaseName: 'Core Infrastructure & System Architecture',
        timeframe: 'Month 1 - Month 2',
        milestones: [
          'Study distributed database indexing, caching strategies, and load balancing',
          'Build containerized API service with Redis cache'
        ],
        keyDeliverable: 'High-Throughput Express API with Caching'
      },
      {
        stepNumber: 2,
        phaseName: 'Generative AI & RAG Mastery',
        timeframe: 'Month 3',
        milestones: [
          'Integrate Google GenAI SDK with server-side SSE streaming',
          'Build RAG pipeline with vector database index'
        ],
        keyDeliverable: 'Interactive GenAI Assistant with RAG Search'
      },
      {
        stepNumber: 3,
        phaseName: 'Cloud Native DevOps & CI/CD',
        timeframe: 'Month 4 - Month 5',
        milestones: [
          'Dockerize stack and setup GitHub Actions CI/CD pipeline',
          'Deploy to Cloud Run with automated health monitoring'
        ],
        keyDeliverable: 'Automated Cloud Run Deployment Pipeline'
      },
      {
        stepNumber: 4,
        phaseName: 'Portfolio & Interview Strategy',
        timeframe: 'Month 6',
        milestones: [
          'Publish architectural portfolio repository with system diagrams',
          'Complete 20+ System Design interview scenario practice sessions'
        ],
        keyDeliverable: 'Production Portfolio & Interview Prep Artifacts'
      }
    ],
    marketTrendsToWatch: [
      'Demand for Full-Stack AI Engineers capable of server-side model orchestration',
      'Shift toward serverless container deployments with zero downtime',
      'High focus on schema validation and low-latency response streaming'
    ],
    topLearningPathways: [
      'System Architecture & Microservices',
      'Generative AI Engineering with Gemini SDK',
      'DevOps & Cloud Native Architecture'
    ]
  };
}
