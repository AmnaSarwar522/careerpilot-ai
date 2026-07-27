import React, { useState } from 'react';
import { User, Target, Award, FileText, Check, X } from 'lucide-react';
import { UserCareerProfile } from '../types';

interface ProfileModalProps {
  userProfile: UserCareerProfile;
  onSaveProfile: (profile: UserCareerProfile) => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  userProfile,
  onSaveProfile,
  onClose,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [targetRole, setTargetRole] = useState(userProfile.targetRole);
  const [experienceLevel, setExperienceLevel] = useState(userProfile.experienceLevel);
  const [targetIndustry, setTargetIndustry] = useState(userProfile.targetIndustry);
  const [careerGoals, setCareerGoals] = useState(userProfile.careerGoals);
  const [skillsInput, setSkillsInput] = useState(userProfile.skills.join(', '));
  const [resumeText, setResumeText] = useState(userProfile.resumeText);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const skillsArray = skillsInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const updatedProfile: UserCareerProfile = {
      ...userProfile,
      name,
      targetRole,
      experienceLevel,
      targetIndustry,
      careerGoals,
      skills: skillsArray,
      resumeText,
      readinessScore: Math.min(100, Math.max(60, 75 + skillsArray.length * 2))
    };

    onSaveProfile(updatedProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl custom-scrollbar animate-scaleUp">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-base">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Career Target Profile</h2>
              <p className="text-xs text-slate-400">Tailors AI Coach responses, ATS scans, and mock questions.</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Target Role / Title</label>
              <input
                type="text"
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
              >
                <option>Student / New Grad</option>
                <option>Entry-to-Mid Level</option>
                <option>Senior Professional</option>
                <option>Executive / Director</option>
                <option>Career Pivot / Transition</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Target Industry</label>
              <input
                type="text"
                value={targetIndustry}
                onChange={(e) => setTargetIndustry(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Core Technical & Soft Skills (comma separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="e.g. React, TypeScript, Express, PostgreSQL, AI APIs, Communication"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Primary Career Goals & Target Compensation</label>
            <textarea
              value={careerGoals}
              onChange={(e) => setCareerGoals(e.target.value)}
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Resume Base Text</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={6}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono text-[11px] focus:outline-none focus:border-indigo-500 custom-scrollbar"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold shadow-lg transition flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Career Profile</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
