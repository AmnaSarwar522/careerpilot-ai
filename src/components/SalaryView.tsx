import React, { useState } from 'react';
import { 
  DollarSign, 
  Sparkles, 
  TrendingUp, 
  Copy, 
  Check, 
  ShieldCheck, 
  Mail, 
  PhoneCall, 
  Award, 
  RefreshCw,
  Gift
} from 'lucide-react';
import { SalaryInsight, UserCareerProfile } from '../types';

interface SalaryViewProps {
  userProfile: UserCareerProfile;
}

export const SalaryView: React.FC<SalaryViewProps> = ({ userProfile }) => {
  const [jobTitle, setJobTitle] = useState(userProfile.targetRole);
  const [location, setLocation] = useState('San Francisco, CA');
  const [experienceLevel, setExperienceLevel] = useState('Mid Level');
  const [currentOffer, setCurrentOffer] = useState('135000');
  const [loading, setLoading] = useState(false);
  const [copiedType, setCopiedType] = useState<'email' | 'script' | null>(null);

  const [insights, setInsights] = useState<SalaryInsight>({
    jobTitle: userProfile.targetRole,
    location: 'San Francisco, CA',
    experienceLevel: 'Mid Level',
    baseSalaryRange: {
      p25: 125000,
      p50: 145000,
      p75: 168000,
      p90: 192000,
    },
    totalCompEstimate: 185000,
    marketDemand: 'Very High',
    keyPerksToNegotiate: [
      'Sign-on Bonus ($10,000 - $20,000)',
      'Equity ISO Grant vesting over 4 years',
      '$3,000 Annual Conference & Learning Stipend',
      'Flexible Remote Work / Home Office Setup Budget'
    ],
    negotiationEmailTemplate: `Dear [Hiring Manager / Recruiter Name],

Thank you so much for extending the offer for the ${userProfile.targetRole} role at [Company Name]. I am genuinely thrilled about the team's vision and the opportunity to contribute.

Based on my background in building full-stack applications, AI SDK integrations, and technical optimization—as well as current market benchmarks for ${userProfile.targetRole} in ${location}—I am writing to inquire if there is flexibility on the base compensation.

Given the scope of the position, I was hoping we could target a base salary closer to $155,000, or explore a one-time sign-on bonus. I am confident this investment will yield immediate dividends in product velocity and software quality.

I look forward to discussing this and reaching an agreement that works for both of us!

Best regards,
${userProfile.name}`,
    counterScript: `Recruiter Phone Call Script:
"Hi [Recruiter Name], thank you for sharing the written offer! I'm really excited about the team culture and product vision. Before signing, I wanted to discuss the base salary component. Based on my technical expertise in React, TypeScript, and Generative AI, as well as current market data for this seniority level in ${location}, similar roles benchmark closer to $155k base. Is there flexibility to adjust the base salary or include a sign-on bonus?"`
  });

  const handleFetchInsights = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/salary-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle,
          location,
          experienceLevel,
          currentOffer: currentOffer ? parseInt(currentOffer, 10) : undefined,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setInsights(data);
      } else {
        throw new Error(data.error || 'Failed to fetch salary insights');
      }
    } catch (err: any) {
      console.error('Salary error:', err);
      alert(`Error generating salary insights: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, type: 'email' | 'script') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
            <DollarSign className="w-3.5 h-3.5 text-amber-400" />
            <span>Compensation & Equity Strategist</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Salary Benchmarks & Offer Negotiator
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Unlock real percentile market data for your target role. Generate recruiter-proven negotiation emails and verbal scripts to maximize your base salary and total compensation package.
          </p>
        </div>

        {/* Inputs Control */}
        <div className="w-full lg:w-auto bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-3 min-w-[300px]">
          <div className="text-xs font-semibold text-slate-300">Market Search Filters:</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] text-slate-500 block">Location</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200 text-xs focus:outline-none"
              />
            </div>

            <div>
              <span className="text-[10px] text-slate-500 block">Base Offer ($)</span>
              <input
                type="number"
                value={currentOffer}
                onChange={(e) => setCurrentOffer(e.target.value)}
                placeholder="e.g. 135000"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200 text-xs focus:outline-none"
              />
            </div>
          </div>

          <button
            id="run-salary-insights-btn"
            onClick={handleFetchInsights}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-1.5"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Searching Salary Databases...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Calculate Market Benchmarks</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Salary Percentile Bar Visualizer */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <span>Base Salary Percentile Breakdown</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Market benchmark for <strong className="text-slate-200">{insights.jobTitle}</strong> in <strong className="text-slate-200">{insights.location}</strong>.
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Est. Total Comp (Base + Bonus + Equity)</span>
            <span className="text-2xl font-black text-emerald-400">{formatCurrency(insights.totalCompEstimate)}</span>
          </div>
        </div>

        {/* Percentile Bars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">25th Percentile</span>
            <div className="text-xl sm:text-2xl font-black text-slate-200">{formatCurrency(insights.baseSalaryRange.p25)}</div>
            <span className="text-[10px] text-slate-500 block">Junior / Entry Level</span>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">50th Percentile (Median)</span>
            <div className="text-xl sm:text-2xl font-black text-indigo-300">{formatCurrency(insights.baseSalaryRange.p50)}</div>
            <span className="text-[10px] text-slate-500 block">Standard Mid-Level</span>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-900/50 space-y-2 ring-1 ring-indigo-500/20">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">75th Percentile (Target)</span>
            <div className="text-xl sm:text-2xl font-black text-emerald-400">{formatCurrency(insights.baseSalaryRange.p75)}</div>
            <span className="text-[10px] text-emerald-500/80 block font-semibold">High Performing / Top Tier</span>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">90th Percentile</span>
            <div className="text-xl sm:text-2xl font-black text-purple-300">{formatCurrency(insights.baseSalaryRange.p90)}</div>
            <span className="text-[10px] text-slate-500 block">Senior Staff / FAANG</span>
          </div>

        </div>

        {/* Negotiable Perks List */}
        <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
          <span className="text-xs font-bold text-amber-300 flex items-center space-x-2">
            <Gift className="w-4 h-4 text-amber-400" />
            <span>High-Yield Non-Salary Compensation Perks to Negotiate:</span>
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
            {insights.keyPerksToNegotiate.map((perk, idx) => (
              <div key={idx} className="flex items-center space-x-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <span className="text-amber-400 font-bold">•</span>
                <span>{perk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Counter Offer Generator Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Email Template Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Counter-Offer Email Template</span>
              </h3>

              <button
                onClick={() => handleCopy(insights.negotiationEmailTemplate, 'email')}
                className="text-xs text-slate-400 hover:text-indigo-300 font-medium flex items-center space-x-1 transition"
              >
                {copiedType === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap font-sans leading-relaxed custom-scrollbar max-h-72 overflow-y-auto">
              {insights.negotiationEmailTemplate}
            </pre>
          </div>

          <p className="text-[11px] text-slate-500">
            Send within 24-48 hours of receiving written offer letter.
          </p>
        </div>

        {/* Verbal Phone Call Script Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <PhoneCall className="w-4 h-4 text-amber-400" />
                <span>Live Recruiter Phone Call Script</span>
              </h3>

              <button
                onClick={() => handleCopy(insights.counterScript, 'script')}
                className="text-xs text-slate-400 hover:text-amber-300 font-medium flex items-center space-x-1 transition"
              >
                {copiedType === 'script' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Script</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 leading-relaxed max-h-72 overflow-y-auto italic">
              {insights.counterScript}
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Stay calm, polite, and enthusiastic while holding firm on your value.
          </p>
        </div>

      </div>

    </div>
  );
};
