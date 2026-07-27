import React, { useState } from 'react';
import { 
  BookmarkCheck, 
  Plus, 
  Trash2, 
  Sparkles, 
  ExternalLink, 
  MapPin, 
  Building2, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { JobApplication, UserCareerProfile } from '../types';

interface TrackerViewProps {
  applications: JobApplication[];
  onAddApplication: (app: JobApplication) => void;
  onUpdateApplicationStatus: (id: string, status: JobApplication['status']) => void;
  onDeleteApplication: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({
  applications,
  onAddApplication,
  onUpdateApplicationStatus,
  onDeleteApplication,
  setActiveTab,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [location, setLocation] = useState('Remote');
  const [salaryRange, setSalaryRange] = useState('$130,000 - $160,000');
  const [notes, setNotes] = useState('');

  const statuses: JobApplication['status'][] = ['Bookmarked', 'Applied', 'Interviewing', 'Offer', 'Archived'];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !roleTitle.trim()) return;

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      companyName,
      roleTitle,
      location: location || 'Remote',
      salaryRange: salaryRange || 'Negotiable',
      status: 'Bookmarked',
      dateAdded: new Date().toISOString().split('T')[0],
      matchScore: Math.floor(Math.random() * 20) + 80, // 80 - 99 match
      notes: notes || 'Target role added from job board.',
      nextStep: 'Tailor resume & run ATS Scan'
    };

    onAddApplication(newApp);
    setCompanyName('');
    setRoleTitle('');
    setNotes('');
    setShowAddModal(false);
  };

  const getStatusBadgeClass = (status: JobApplication['status']) => {
    switch (status) {
      case 'Offer': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Interviewing': return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'Applied': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Bookmarked': return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      default: return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <BookmarkCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Job Opportunity Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Application Tracker & Strategy Board
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Organize target job opportunities across application stages. Run AI resume tailored scans or practice mock interviews for active pipeline leads.
          </p>
        </div>

        <button
          id="add-application-btn"
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-indigo-600/30 transition flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Track New Role</span>
        </button>
      </div>

      {/* Kanban / Stage Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {['Bookmarked', 'Applied', 'Interviewing', 'Offer'].map((stage) => {
          const stageApps = applications.filter(a => a.status === stage);

          return (
            <div key={stage} className="bg-slate-900/80 border border-slate-800/80 rounded-3xl p-4 space-y-3 flex flex-col h-[520px]">
              
              {/* Stage Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 px-1">
                <span className="text-xs font-bold text-white flex items-center space-x-2">
                  <span>{stage}</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {stageApps.length}
                </span>
              </div>

              {/* Application Cards List */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
                {stageApps.length === 0 ? (
                  <div className="text-center py-12 text-slate-600 text-xs italic">
                    No roles in {stage}
                  </div>
                ) : (
                  stageApps.map((app) => (
                    <div
                      key={app.id}
                      className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 space-y-3 shadow-md transition group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-white text-sm group-hover:text-indigo-300 transition">{app.companyName}</h4>
                          <p className="text-xs text-slate-300">{app.roleTitle}</p>
                        </div>

                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          title="Delete Application"
                          className="text-slate-600 hover:text-rose-400 p-1 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{app.location}</span>
                        <span className="font-semibold text-emerald-400">{app.matchScore}% Match</span>
                      </div>

                      {/* Status Selector Dropdown */}
                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        <span className="text-[10px] text-slate-500">Move Stage:</span>
                        <select
                          value={app.status}
                          onChange={(e) => onUpdateApplicationStatus(app.id, e.target.value as JobApplication['status'])}
                          className="bg-slate-900 border border-slate-700 rounded-lg text-[11px] text-slate-200 px-2 py-1 focus:outline-none"
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>

                      {/* AI Quick Actions per Card */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          onClick={() => setActiveTab('resume')}
                          title="Tailor Resume for this Role"
                          className="flex-1 text-[10px] font-semibold py-1 rounded-lg bg-indigo-950/60 text-indigo-300 hover:bg-indigo-900/60 border border-indigo-800/40 text-center transition flex items-center justify-center space-x-1"
                        >
                          <FileText className="w-3 h-3" />
                          <span>Tailor Resume</span>
                        </button>

                        <button
                          onClick={() => setActiveTab('interview')}
                          title="Practice Mock Interview for this Role"
                          className="flex-1 text-[10px] font-semibold py-1 rounded-lg bg-purple-950/60 text-purple-300 hover:bg-purple-900/60 border border-purple-800/40 text-center transition flex items-center justify-center space-x-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Practice Interview</span>
                        </button>
                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Add New Role Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Plus className="w-5 h-5 text-indigo-400" />
                <span>Track New Job Opportunity</span>
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. OpenAI, Stripe, Google"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Role Title *</label>
                <input
                  type="text"
                  required
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="San Francisco, CA or Remote"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Salary Estimate</label>
                  <input
                    type="text"
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    placeholder="$140k - $170k"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Notes / Referral Context</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="e.g. Referral via Jane on LinkedIn, interview scheduled for next week..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md transition"
                >
                  Save to Pipeline
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
