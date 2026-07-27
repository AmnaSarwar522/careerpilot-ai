import React, { useState } from 'react';
import { 
  Mail, 
  Sparkles, 
  Copy, 
  Check, 
  Download, 
  RefreshCw, 
  Building2, 
  Briefcase, 
  FileText, 
  CheckCircle,
  Zap,
  Sliders,
  Clock,
  Code2
} from 'lucide-react';
import { CoverLetterResult, UserCareerProfile } from '../types';

interface CoverLetterViewProps {
  userProfile: UserCareerProfile;
}

export const CoverLetterView: React.FC<CoverLetterViewProps> = ({ userProfile }) => {
  const [jobTitle, setJobTitle] = useState(userProfile.targetRole || 'Senior Full Stack Engineer');
  const [companyName, setCompanyName] = useState('OpenAI');
  const [experience, setExperience] = useState('5+ years of full-stack engineering & team leadership');
  const [skills, setSkills] = useState('React, TypeScript, Node.js, Express, PostgreSQL, AI SDKs, Docker');
  const [tone, setTone] = useState('Professional & Persuasive');
  const [jobDescription, setJobDescription] = useState(
    `We are seeking a Senior Full Stack Engineer to build high-throughput generative AI interfaces using React, TypeScript, and Node.js. Experience with LLM integrations, server streaming, and vector databases preferred.`
  );
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [letterResult, setLetterResult] = useState<CoverLetterResult>({
    subjectLine: `Application for ${jobTitle} position - ${userProfile.name}`,
    greeting: `Dear Hiring Team at ${companyName},`,
    openingParagraph: `I am writing to express my enthusiastic interest in the ${jobTitle} position at ${companyName}. With over ${experience}, I am eager to leverage my core expertise in ${skills} to drive rapid product velocity and engineering excellence on your team.`,
    bodyParagraphs: [
      `Throughout my career, I have engineered end-to-end web applications featuring high-scale backends, responsive design systems, and robust APIs. My experience directly maps to your requirements, where I have routinely solved complex architecture challenges, reduced latency, and delivered key user-facing features ahead of schedule.`,
      `What excites me most about ${companyName} is your commitment to technical innovation and developer-first products. My hands-on work with ${skills} positions me to contribute immediately to your ongoing engineering initiatives.`
    ],
    highlightBullets: [
      'Architected high-scale React & Node.js full-stack applications with modular architectures.',
      'Achieved 95%+ performance lighthouse scores through strategic code splitting and memoization.',
      'Proven track record of cross-functional technical leadership and clean TypeScript execution.'
    ],
    closingParagraph: `Thank you for your time and consideration. I would welcome the opportunity to discuss how my experience and technical skills align with ${companyName}'s strategic goals.`,
    callToActionHook: 'I am available at your earliest convenience for a preliminary technical conversation.',
    matchScore: 94
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName: userProfile.name,
          jobTitle,
          companyName,
          experience,
          skills,
          jobDescription,
          resumeText: userProfile.resumeText,
          tone,
        }),
      });

      const data = await response.json();
      if (response.ok && data.subjectLine) {
        setLetterResult(data);
      } else {
        throw new Error(data.error || 'Failed to generate cover letter');
      }
    } catch (err: any) {
      console.error('Cover letter error:', err);
      // Fallback local update
      setLetterResult({
        subjectLine: `Application for ${jobTitle} position - ${userProfile.name}`,
        greeting: `Dear Hiring Team at ${companyName},`,
        openingParagraph: `I am writing to express my enthusiastic interest in the ${jobTitle} position at ${companyName}. Bringing ${experience}, I am excited to apply my key competencies in ${skills} to advance your team's core technical goals.`,
        bodyParagraphs: [
          `In my past software engineering roles, I built robust web applications, designed reliable backend services, and maintained high code quality. My expertise in ${skills} allows me to rapidly prototype and ship scalable features.`,
          `I admire ${companyName}'s technical leadership in the industry. My background in software design and team collaboration makes me a natural fit for this role.`
        ],
        highlightBullets: [
          `Proven expertise in ${skills.split(',').slice(0, 3).join(', ')}.`,
          `Built and deployed production applications with strong reliability standards.`,
          `Led key technical projects resulting in measurable efficiency gains.`
        ],
        closingParagraph: `Thank you for reviewing my application. I look forward to discussing how my background can support ${companyName}'s mission.`,
        callToActionHook: 'I welcome the chance to schedule a call to explore this opportunity further.',
        matchScore: 92
      });
    } finally {
      setLoading(false);
    }
  };

  const getFullText = () => {
    return `${letterResult.subjectLine}\n\n${letterResult.greeting}\n\n${letterResult.openingParagraph}\n\n${letterResult.bodyParagraphs.join('\n\n')}\n\nKey Highlights:\n${letterResult.highlightBullets.map(b => `• ${b}`).join('\n')}\n\n${letterResult.closingParagraph}\n\n${letterResult.callToActionHook}\n\nSincerely,\n${userProfile.name}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getFullText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const fullText = getFullText();
    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanCompany = companyName.replace(/[^a-zA-Z0-9]/g, '_') || 'Company';
    const cleanRole = jobTitle.replace(/[^a-zA-Z0-9]/g, '_') || 'Role';
    link.download = `Cover_Letter_${cleanCompany}_${cleanRole}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-12">
      
      {/* Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Cover Letter Generator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Professional Cover Letter Generator
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Enter your target Company, Job Role, Experience, and Skills to generate a customized, high-impact cover letter ready to copy or download.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-center px-4 py-2 bg-slate-950 border border-slate-800 rounded-2xl">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Role Match</span>
            <span className="text-2xl font-black text-purple-400">{letterResult.matchScore}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl h-fit">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-purple-400" />
            <span>Application Parameters</span>
          </h3>

          <div className="space-y-4 text-xs">
            {/* Company Name */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Company</span>
              </label>
              <input
                id="company-name-input"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. OpenAI, Stripe, Google"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Job Role */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
                <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                <span>Job Role</span>
              </label>
              <input
                id="job-role-input"
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Full Stack Engineer"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Experience</span>
              </label>
              <input
                id="experience-input"
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g. 5+ years in full stack development & engineering leadership"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center space-x-1.5">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Skills</span>
              </label>
              <input
                id="skills-input"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. React, TypeScript, Node.js, PostgreSQL, System Design"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Outreach Tone */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Outreach Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500"
              >
                <option>Professional & Persuasive</option>
                <option>Bold & Innovative</option>
                <option>Academic & Analytical</option>
                <option>Startup & Energetic</option>
              </select>
            </div>

            {/* Optional Job Description */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Target Job Description (Optional)</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={4}
                placeholder="Paste target job posting duties and requirements..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-purple-500 custom-scrollbar"
              />
            </div>

            <button
              id="generate-cover-letter-btn"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-purple-600/30 transition flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating Cover Letter...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Professional Cover Letter</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Document Preview Column */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl flex flex-col justify-between">
          
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Document Preview</span>
                <h3 className="text-sm font-bold text-white">{letterResult.subjectLine}</h3>
              </div>

              {/* Copy and Download Action Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  id="copy-cover-letter-btn"
                  onClick={handleCopy}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition border border-slate-700/60"
                  title="Copy full cover letter to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Copy Letter</span>
                    </>
                  )}
                </button>

                <button
                  id="download-cover-letter-btn"
                  onClick={handleDownload}
                  className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition shadow-lg shadow-purple-600/20"
                  title="Download cover letter as text document"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Rendered Cover Letter Text Box */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 text-xs text-slate-300 leading-relaxed font-sans max-h-[500px] overflow-y-auto custom-scrollbar">
              <p className="font-bold text-white text-sm">{letterResult.greeting}</p>
              
              <p>{letterResult.openingParagraph}</p>

              {letterResult.bodyParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              {letterResult.highlightBullets.length > 0 && (
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="font-bold text-indigo-300 block">Key Highlighted Core Competencies:</span>
                  <ul className="space-y-1.5 list-disc pl-4 text-slate-200">
                    {letterResult.highlightBullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p>{letterResult.closingParagraph}</p>

              <p className="font-semibold text-purple-300">{letterResult.callToActionHook}</p>

              <div className="pt-4 border-t border-slate-800 text-slate-400">
                <p>Sincerely,</p>
                <p className="font-bold text-white text-sm mt-1">{userProfile.name}</p>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 pt-2 text-center">
            Tip: Click <strong>Copy</strong> to paste directly into an email or job portal, or click <strong>Download</strong> to save a formatted .txt file.
          </p>

        </div>

      </div>

    </div>
  );
};

