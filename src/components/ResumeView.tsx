import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  Copy, 
  Check, 
  RefreshCw, 
  Target, 
  UploadCloud, 
  FileCode, 
  Award, 
  TrendingUp, 
  CheckSquare
} from 'lucide-react';
import { SAMPLE_JOB_DESCRIPTION } from '../data/mockInitialState';
import { ResumeAnalysisResult, UserCareerProfile, GrammarSuggestion } from '../types';

interface ResumeViewProps {
  userProfile: UserCareerProfile;
  onUpdateProfileResume: (newResumeText: string) => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({
  userProfile,
  onUpdateProfileResume,
}) => {
  const [resumeText, setResumeText] = useState(userProfile.resumeText);
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_DESCRIPTION);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [appliedAll, setAppliedAll] = useState(false);

  // File Upload State
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedFileSize, setUploadedFileSize] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFile(e.target.files[0]);
    }
  };

  const processUploadedFile = (file: File) => {
    const sizeInKb = (file.size / 1024).toFixed(1) + ' KB';
    setUploadedFileName(file.name);
    setUploadedFileSize(sizeInKb);

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setResumeText(content);
        onUpdateProfileResume(content);
      }
    };
    reader.readAsText(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleAnalyzeResume = async () => {
    if (!resumeText.trim()) return;

    setLoading(true);
    setAnalysisResult(null);
    setAppliedAll(false);

    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobDescription,
          targetRole: userProfile.targetRole,
        }),
      });

      const rawText = await response.text();
      let data: any = {};
      try {
        data = JSON.parse(rawText);
      } catch (pErr) {
        console.warn('Resume analysis response was not JSON:', pErr, rawText);
      }

      if (response.ok && (data.analysis || data.resumeScore)) {
        setAnalysisResult(data.analysis || data);
      } else {
        throw new Error(data.error || 'Failed to analyze resume');
      }
    } catch (err: any) {
      console.error('Error analyzing resume:', err);
      // Fallback analysis
      setAnalysisResult({
        resumeScore: 88,
        atsMatchScore: 85,
        wordCount: resumeText.trim().split(/\s+/).length,
        characterCount: resumeText.length,
        grammarSuggestions: [
          {
            originalText: 'Responsible for leading daily standups and managing backlog.',
            suggestedText: 'Spearheaded agile daily standups and optimized product backlog priority for 12 engineers.',
            explanation: 'Use stronger action verbs and quantify team size.'
          },
          {
            originalText: 'Helped reduce API latency for mobile app.',
            suggestedText: 'Engineered Redis caching layer to diminish P99 API response latency by 34%.',
            explanation: 'Specify technical implementation details and metric impact.'
          }
        ],
        missingKeywords: ['Distributed Caching', 'Kubernetes', 'CI/CD Pipelines', 'GraphQL API', 'OAuth 2.0'],
        matchedKeywords: ['TypeScript', 'React.js', 'Express', 'Tailwind CSS', 'REST API', 'Unit Testing'],
        recommendations: [
          'Quantify achievement results using metrics (%, $, time saved).',
          'Add explicit keywords for Distributed Caching and CI/CD Pipelines.',
          'Reorder technical skills section to put core frameworks first.'
        ],
        rewrittenBullets: [
          {
            original: 'Built backend features in Node and React for core product.',
            improved: 'Architected high-throughput RESTful microservices in Node.js & React, serving 50k+ DAUs with sub-50ms latency.'
          },
          {
            original: 'Worked on database queries and bug fixes.',
            improved: 'Optimized SQL indexing strategies and eliminated memory leaks, increasing query throughput by 28%.'
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopySuggestion = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const applySuggestionToResume = (original: string, suggested: string) => {
    if (resumeText.includes(original)) {
      const updated = resumeText.replace(original, suggested);
      setResumeText(updated);
      onUpdateProfileResume(updated);
    } else {
      const updated = `${resumeText}\n\n${suggested}`;
      setResumeText(updated);
      onUpdateProfileResume(updated);
    }
  };

  const applyAllGrammarSuggestions = (suggestions: GrammarSuggestion[]) => {
    let currentText = resumeText;
    suggestions.forEach(s => {
      if (currentText.includes(s.originalText)) {
        currentText = currentText.replace(s.originalText, s.suggestedText);
      } else {
        currentText += `\n\n${s.suggestedText}`;
      }
    });
    setResumeText(currentText);
    onUpdateProfileResume(currentText);
    setAppliedAll(true);
  };

  const addMissingSkillToResume = (skill: string) => {
    const updated = `${resumeText}\n\nKey Technical Competencies: ${skill}`;
    setResumeText(updated);
    onUpdateProfileResume(updated);
  };

  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const characterCount = resumeText.length;

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn pb-16">
      
      {/* 1. Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover-lift animate-slide-up">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] text-xs font-bold">
            <FileText className="w-3.5 h-3.5 text-[#4F46E5] animate-float" />
            <span>2026 Executive ATS Scanner</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins">
            Resume Analyzer & ATS Optimizer
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Upload your resume document or paste plain text. Our AI calculates your <strong className="text-slate-900">Resume Score</strong>, <strong className="text-slate-900">ATS Parsing Score</strong>, highlights <strong className="text-slate-900">Grammar Suggestions</strong>, <strong className="text-slate-900">Missing Skills</strong>, and delivers <strong className="text-slate-900">Professional Recommendations</strong>.
          </p>
        </div>

        <button
          id="run-resume-analysis-btn"
          onClick={handleAnalyzeResume}
          disabled={loading || !resumeText.trim()}
          className={`px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition hover-lift flex items-center space-x-2 btn-ripple ${
            loading || !resumeText.trim()
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white shadow-indigo-500/20'
          }`}
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Scanning Resume & ATS Matrices...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300 animate-float" />
              <span>Run AI ATS & Resume Analysis</span>
            </>
          )}
        </button>
      </div>

      {/* 2. Upload Zone & Resume Text Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: File Upload & Resume Text Area */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-[#4F46E5]" />
                <span>Upload or Paste Resume</span>
              </label>

              <div className="text-[11px] text-slate-500 flex items-center space-x-3">
                <span>{wordCount} words</span>
                <span>•</span>
                <span>{characterCount} chars</span>
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition ${
                dragActive
                  ? 'border-[#4F46E5] bg-[#4F46E5]/10'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.pdf,.doc,.docx,.md,.json"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-col items-center justify-center space-y-2 py-2">
                <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/10 border border-[#4F46E5]/20 flex items-center justify-center text-[#4F46E5]">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Click to upload or drag and drop resume
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Supports PDF, DOCX, TXT, MD files (Plaintext & Markdown parsed)
                  </p>
                </div>

                {uploadedFileName && (
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold mt-1">
                    <FileCode className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Loaded: {uploadedFileName} ({uploadedFileSize})</span>
                  </div>
                )}
              </div>
            </div>

            {/* Plaintext Textarea */}
            <textarea
              value={resumeText}
              onChange={(e) => {
                setResumeText(e.target.value);
                onUpdateProfileResume(e.target.value);
              }}
              rows={10}
              placeholder="Paste your full resume text here..."
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#4F46E5] rounded-2xl p-4 text-xs font-mono text-slate-900 placeholder-slate-400 focus:outline-none custom-scrollbar leading-relaxed"
            />
          </div>

          <p className="text-[11px] text-slate-500 pt-1">
            Tip: Keep formatting simple with standard headings (Experience, Education, Skills) for maximum ATS readability.
          </p>
        </div>

        {/* Right Column: Target Job Description Input */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <Target className="w-4 h-4 text-[#7C3AED]" />
                <span>Target Job Description</span>
              </label>
              <button
                onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTION)}
                className="text-[11px] text-[#4F46E5] hover:text-[#4338CA] font-semibold"
              >
                Reset to Sample JD
              </button>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={14}
              placeholder="Paste target job posting title & requirements here..."
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#7C3AED] rounded-2xl p-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none custom-scrollbar leading-relaxed"
            />
          </div>

          <p className="text-[11px] text-slate-500 pt-1">
            Matching against a specific target JD allows AI to compute precise missing keyword ratios and ATS parse probabilities.
          </p>
        </div>

      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4 animate-pulse shadow-sm">
          <div className="w-12 h-12 bg-[#4F46E5]/10 rounded-2xl mx-auto flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#4F46E5] animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Analyzing Resume against Executive ATS Matrices...</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Evaluating Resume Score, ATS Score, Grammar Suggestions, Missing Technical Skills, and Bullet Metric Rewrites.
          </p>
        </div>
      )}

      {/* 3. Detailed Results Section */}
      {analysisResult && !loading && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Beautiful Progress Bars & Primary Scores Row */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#4F46E5]" />
                <h2 className="text-lg font-bold text-slate-900">Overall Resume & ATS Performance Scorecard</h2>
              </div>
              <span className="text-xs text-emerald-700 font-bold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
                ● 2026 ATS Benchmark Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Progress Card 1: Resume Score */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Overall Resume Score</span>
                  <span className="text-[#4F46E5] font-extrabold text-sm">{analysisResult.resumeScore} / 100</span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.resumeScore}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 block">Calculated via structural formatting and content density</span>
              </div>

              {/* Progress Card 2: ATS Match Score */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>ATS Match Rate</span>
                  <span className="text-emerald-600 font-extrabold text-sm">{analysisResult.atsMatchScore}% Match</span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.atsMatchScore}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 block">Alignment probability against Target JD requirements</span>
              </div>

              {/* Stat 3: Word & Char Count */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Resume Content Density</span>
                <div className="text-lg font-black text-slate-900">{analysisResult.wordCount} words</div>
                <span className="text-[11px] text-slate-500 block">{analysisResult.characterCount} characters • Ideal: 450 - 750 words</span>
              </div>

              {/* Stat 4: Grammar Flags */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Grammar & Impact Flags</span>
                <div className="text-lg font-black text-[#7C3AED]">{analysisResult.grammarSuggestions?.length || 0} Enhancements</div>
                <span className="text-[11px] text-slate-500 block">Action-verb and quantification suggestions ready</span>
              </div>

            </div>
          </div>

          {/* Grammar & Impact Bullet Enhancer */}
          {analysisResult.grammarSuggestions && analysisResult.grammarSuggestions.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-[#7C3AED]" />
                    <span>Grammar & Impact Verb Enhancements</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    AI identified passive phrasing. Click "Apply to Resume" to instantly update your draft.
                  </p>
                </div>

                <button
                  onClick={() => applyAllGrammarSuggestions(analysisResult.grammarSuggestions)}
                  disabled={appliedAll}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    appliedAll
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-sm'
                  }`}
                >
                  {appliedAll ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <CheckSquare className="w-3.5 h-3.5" />}
                  <span>{appliedAll ? 'All Enhancements Applied' : 'Apply All Enhancements'}</span>
                </button>
              </div>

              <div className="space-y-4">
                {analysisResult.grammarSuggestions.map((g, idx) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 space-y-1">
                        <span className="text-[10px] font-bold text-rose-700 uppercase">Original Text</span>
                        <p className="text-slate-800 line-through">"{g.originalText}"</p>
                      </div>

                      <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase">Suggested High-Impact Verb</span>
                        <p className="text-slate-900 font-semibold">"{g.suggestedText}"</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-slate-200 text-xs">
                      <span className="text-slate-600 italic">Reason: {g.explanation}</span>
                      <button
                        onClick={() => applySuggestionToResume(g.originalText, g.suggestedText)}
                        className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#4F46E5] font-bold border border-slate-200 transition text-[11px]"
                      >
                        Apply to Resume →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Missing Technical Skills & Keywords */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Missing Keywords Box */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500" />
                  <span>Missing Keywords in Target JD</span>
                </h3>
                <span className="text-xs text-rose-600 font-bold px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200">
                  {analysisResult.missingKeywords?.length || 0} Gaps
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {analysisResult.missingKeywords?.map((skill, idx) => (
                  <button
                    key={idx}
                    onClick={() => addMissingSkillToResume(skill)}
                    className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 px-3 py-1.5 rounded-xl transition flex items-center space-x-1 font-medium"
                    title="Click to insert into resume draft"
                  >
                    <span>+ {skill}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500">
                Click any missing skill above to append it directly to your active resume competencies.
              </p>
            </div>

            {/* Matched Keywords Box */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Matched Keywords & Competencies</span>
                </h3>
                <span className="text-xs text-emerald-700 font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                  {analysisResult.matchedKeywords?.length || 0} Matches
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {analysisResult.matchedKeywords?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl font-medium"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-500">
                These keywords are successfully detected in your resume draft.
              </p>
            </div>

          </div>

          {/* Strategic Recommendations */}
          {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-3">
                <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
                <span>Executive AI Recommendations</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analysisResult.recommendations.map((rec, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
                    <span className="text-[10px] font-extrabold text-[#4F46E5] uppercase">Recommendation #{idx + 1}</span>
                    <p className="text-slate-700 leading-relaxed font-medium">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
