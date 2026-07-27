import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Target, 
  Zap, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  BookOpen, 
  Star, 
  Compass, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  TrendingUp, 
  Lock, 
  Clock 
} from 'lucide-react';

interface LandingViewProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onGetStarted, onLogin }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Import & Scan Resume',
      subtitle: 'Instant ATS Keyword Analysis',
      description: 'Upload or paste your existing resume text. Our Gemini AI engine extracts technical competencies, quantifies impact metrics, and calculates exact alignment against target role job descriptions.',
      badge: 'Step 1: Resume Scan',
      color: 'from-[#4F46E5] to-[#7C3AED]'
    },
    {
      number: '02',
      title: 'Bridge Technical Gaps',
      subtitle: 'Targeted Curriculum & Skills',
      description: 'Pinpoint missing core competencies for 2026 industry standards. Generate a personalized 4-week study planner with daily micro-tasks and milestone project deliverables.',
      badge: 'Step 2: Gap Analysis',
      color: 'from-[#7C3AED] to-[#EC4899]'
    },
    {
      number: '03',
      title: 'Master STAR Interviews',
      subtitle: 'Live Audio & STAR Evaluation',
      description: 'Practice mock technical and behavioral questions in our AI Studio with voice dictation. Receive instant rubric scoring across Situation, Task, Action, and Result dimensions.',
      badge: 'Step 3: Interview Drills',
      color: 'from-emerald-600 to-teal-600'
    },
    {
      number: '04',
      title: 'Negotiate & Land Offer',
      subtitle: 'Market Salary Benchmarks',
      description: 'Access percentile salary breakdown models (25th, 50th, 90th percentile) and generate high-leverage counter-offer script emails to maximize your total compensation.',
      badge: 'Step 4: Offer Mastery',
      color: 'from-amber-600 to-orange-600'
    }
  ];

  const faqs = [
    {
      q: 'How does CareerPilot AI calculate my ATS Match Score?',
      a: 'CareerPilot scans your resume text against target job description requirements using Google Gemini 2.5 Flash. It evaluates keyword density, technical skill alignment, quantifiable achievement metrics, and formatting compatibility to give you an objective ATS percentage score.'
    },
    {
      q: 'Can I use the Mock Interview Studio with audio voice dictation?',
      a: 'Yes! CareerPilot integrates browser Web Speech API allowing you to speak your interview responses aloud naturally. The AI transcribes your spoken answers in real-time and evaluates them using the STAR (Situation, Task, Action, Result) framework.'
    },
    {
      q: 'Is my resume and career profile data kept private and secure?',
      a: 'Absolutely. All candidate data is isolated per session. We never sell, share, or train public AI models on your private personal resume information.'
    },
    {
      q: 'How does the Salary Strategist benchmark target compensation?',
      a: 'Our salary engine aggregates industry benchmarks, location adjustments, and seniority tiers (Junior, Mid, Senior, Lead, Executive) to output 25th, 50th, 75th, and 90th percentile base, equity, and bonus breakdowns.'
    },
    {
      q: 'Can I generate customized cover letters for different companies?',
      a: 'Yes. You can select custom outreach tones (Professional, Bold, Startup, Academic) and enter company details to draft perfectly tailored, high-converting cover letters in seconds.'
    }
  ];

  return (
    <div className="space-y-24 max-w-7xl mx-auto pb-16 animate-fadeIn">
      
      {/* 1. Landing Header / Inner Nav */}
      <div className="glassmorphism rounded-3xl p-4 sm:p-5 flex items-center justify-between shadow-md sticky top-20 z-40 transition-all duration-300">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black shadow-md hover-lift">
            <Compass className="w-6 h-6 animate-float" />
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-base tracking-tight block font-poppins">CareerPilot AI</span>
            <span className="text-[10px] text-slate-500 font-medium">Precision Career Co-Pilot Platform</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onLogin}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 hover-lift transition btn-ripple"
          >
            Sign In
          </button>
          <button
            onClick={onGetStarted}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs shadow-md hover-lift transition flex items-center space-x-1.5 btn-ripple"
          >
            <span>Launch Co-Pilot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Gradient Hero Section with Animated Gradient Background */}
      <section className="relative overflow-hidden pt-8 pb-16 text-center space-y-8 rounded-3xl glass-card p-6 sm:p-12 shadow-sm border border-slate-200/80">
        
        {/* Floating Icons Decorator Background */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute top-1/2 -right-8 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl animate-float-fast" />

        {/* Top Floating Badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full glassmorphism text-[#4F46E5] text-xs sm:text-sm font-bold shadow-sm hover-lift animate-slide-up">
          <Sparkles className="w-4 h-4 text-amber-500 animate-float" />
          <span>Next-Gen Career Co-Pilot Engine</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight max-w-5xl mx-auto font-poppins animate-slide-up">
          Navigate Your Career Ascent with <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text animated-gradient-bg">
            Precision AI Intelligence
          </span>
        </h1>

        <p className="text-slate-600 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal animate-slide-up">
          The all-in-one AI career co-pilot for students, software engineers, and ambitious professionals. Analyze ATS resumes, practice STAR interviews with voice dictation, and bridge technical skill gaps in real-time.
        </p>

        {/* Call To Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 animate-slide-up">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] hover:opacity-95 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-indigo-500/25 transition hover-lift flex items-center justify-center space-x-2 btn-ripple"
          >
            <span>Launch Free Co-Pilot Workspace</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onLogin}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glassmorphism hover:bg-white/90 text-slate-700 border border-slate-200 font-bold text-sm sm:text-base transition hover-lift flex items-center justify-center space-x-2 shadow-sm btn-ripple"
          >
            <Lock className="w-4 h-4 text-[#4F46E5]" />
            <span>Guest Account Sign In</span>
          </button>
        </div>

        {/* Professional Illustration / Visual Showcase */}
        <div className="pt-8 max-w-5xl mx-auto animate-fadeIn">
          <div className="glass-card rounded-3xl p-4 sm:p-6 shadow-xl relative overflow-hidden text-left hover-lift">
            
            {/* Window Controls Decorator */}
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs text-slate-400 font-mono ml-2">careerpilot-applet.v2026.ai</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold animate-pulse">
                  ● Gemini 2.5 Live
                </span>
              </div>
            </div>

            {/* Simulated Workspace Dashboard UI Graphic */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Sidebar Mini */}
              <div className="md:col-span-3 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Candidate Profile</div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] flex items-center justify-center font-bold text-white text-xs shadow-sm">AR</div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 font-poppins">Alex Rivera</div>
                    <div className="text-[10px] text-[#4F46E5] font-semibold">Senior Software Engineer</div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="p-2 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] text-[11px] font-semibold flex items-center justify-between">
                    <span>ATS Scan Score</span>
                    <span className="font-bold text-emerald-600">88%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white text-slate-600 border border-slate-200 text-[11px] flex items-center justify-between">
                    <span>STAR Interview Drills</span>
                    <span className="text-slate-900 font-bold">12 Completed</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white text-slate-600 border border-slate-200 text-[11px] flex items-center justify-between">
                    <span>Pipeline Tracked</span>
                    <span className="text-slate-900 font-bold">6 Target Roles</span>
                  </div>
                </div>
              </div>

              {/* Main Preview Screen */}
              <div className="md:col-span-9 bg-slate-50/90 p-5 rounded-2xl border border-slate-200/80 space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#4F46E5] animate-float" />
                    <span className="text-xs font-bold text-slate-900 font-poppins">Live AI Career Copilot Active Analysis</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">200ms latency</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs card-hover">
                    <span className="text-[10px] text-slate-400 font-semibold block">Top Keyword Gap</span>
                    <span className="text-xs font-bold text-rose-600">Distributed Caching</span>
                    <span className="text-[9px] text-slate-500 block">+24% ATS Impact</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs card-hover">
                    <span className="text-[10px] text-slate-400 font-semibold block">STAR Answer Quality</span>
                    <span className="text-xs font-bold text-emerald-600">92/100 (Strong)</span>
                    <span className="text-[9px] text-slate-500 block">Quantifiable Metrics Included</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs card-hover">
                    <span className="text-[10px] text-slate-400 font-semibold block">Target Salary Lift</span>
                    <span className="text-xs font-bold text-[#4F46E5]">$165,000 / yr</span>
                    <span className="text-[9px] text-slate-500 block">90th Percentile Senior Band</span>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs hover-lift cursor-pointer" onClick={onGetStarted}>
                  <div className="flex items-center space-x-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <span>Next Milestone: <strong>System Design Rate Limiting Drill</strong></span>
                  </div>
                  <span className="text-[#4F46E5] font-bold">Start Now →</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Interactive Workflow / How It Works */}
      <section className="space-y-8 text-center animate-slide-up">
        <div className="space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider">How CareerPilot AI Works</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-poppins">
            A Structured 4-Step Career Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            From initial resume optimization to final salary negotiation, our platform guides every step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {steps.map((step, idx) => (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer space-y-4 card-hover ${
                activeStep === idx
                  ? 'bg-white border-[#4F46E5] shadow-lg ring-2 ring-[#4F46E5]/20 scale-[1.02]'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-slate-300 font-poppins">{step.number}</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#4F46E5]/10 text-[#4F46E5]">
                  {step.badge}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-base font-poppins">{step.title}</h3>
                <h4 className="text-xs font-semibold text-[#4F46E5] mt-0.5">{step.subtitle}</h4>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="space-y-8 text-center animate-slide-up">
        <div className="space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider">Suite Capabilities</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-poppins">
            Everything You Need to Ace Your Job Search
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center hover-lift">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">ATS Resume Scanners</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload your resume and target job description to get instant keyword alignment scores, impact metric suggestions, and formatting flags.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center hover-lift">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">STAR Interview Studio</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Practice mock technical, HR, and coding questions with real-time audio voice dictation and rubric scoring across Situation, Task, Action, and Result.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 hover-lift">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">4-Week Study Planner</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generate structured daily tasks, weekly milestone deliverables, monthly progress steps, and interactive calendar views tailored to your schedule.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 hover-lift">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">Salary Benchmarks</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Explore 25th, 50th, 75th, and 90th percentile base, equity, and bonus breakdowns by seniority level and generate high-leverage negotiation scripts.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-pink-50 text-[#EC4899] flex items-center justify-center border border-pink-100 hover-lift">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">Skill Gap Analyzer</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Identify missing technical dependencies and receive tailored learning paths for 2026 industry requirements.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs card-hover">
            <div className="w-10 h-10 rounded-2xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center hover-lift">
              <Sparkles className="w-5 h-5 animate-float" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-poppins">AI Chat Assistant</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Chat 1:1 with specialized recruiter and engineering personas featuring markdown formatting, code block copying, and starter prompts.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-8 max-w-3xl mx-auto text-left animate-slide-up">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider">Got Questions?</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = activeFaq === i;
            return (
              <div 
                key={i}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 shadow-xs hover:border-slate-300"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                >
                  <span className="font-poppins">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#4F46E5]" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="animated-gradient-bg rounded-3xl p-8 sm:p-12 text-center text-white space-y-6 shadow-xl relative overflow-hidden animate-slide-up">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" />
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight font-poppins">
          Ready to Accelerate Your Career Path?
        </h2>
        <p className="text-xs sm:text-sm text-indigo-100 max-w-xl mx-auto leading-relaxed font-sans">
          Join thousands of engineering candidates using CareerPilot AI to optimize resumes, pass technical interviews, and negotiate top compensation packages.
        </p>

        <div className="pt-2">
          <button
            onClick={onGetStarted}
            className="px-8 py-4 rounded-2xl bg-white text-[#4F46E5] hover:bg-indigo-50 font-extrabold text-sm sm:text-base shadow-xl transition hover-lift btn-ripple"
          >
            Get Started Now — It's Free
          </button>
        </div>
      </section>

    </div>
  );
};
