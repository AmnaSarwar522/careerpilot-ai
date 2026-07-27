import React, { useState } from 'react';
import { 
  Sliders, 
  Bell, 
  ShieldCheck, 
  Sparkles, 
  Check, 
  Save, 
  Moon, 
  Sun, 
  Database,
  Trash2,
  RefreshCw
} from 'lucide-react';
import { UserSettings } from '../types';

export const SettingsView: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>({
    emailNotifications: true,
    weeklyProgressDigest: true,
    aiModel: 'gemini-3.6-flash',
    themeMode: 'dark',
    autoSaveDrafts: true,
    displayDensity: 'comfortable'
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fadeIn">
      
      {/* Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>App Preferences & Configuration</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">System Settings</h1>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg transition flex items-center space-x-2"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Preferences Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </>
          )}
        </button>
      </div>

      {/* Model & AI Settings */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>AI Intelligence & Engine Config</span>
        </h3>

        <div className="space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Active Gemini Engine</span>
              <span className="text-slate-400">Uses server-side Gemini 3.6 Flash for zero-latency responses.</span>
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
              gemini-3.6-flash (Active)
            </span>
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Auto-Save Interview & Draft Logs</span>
              <span className="text-slate-400">Automatically preserve mock audio transcripts and resume edits.</span>
            </div>

            <input
              type="checkbox"
              checked={settings.autoSaveDrafts}
              onChange={(e) => setSettings({ ...settings, autoSaveDrafts: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Bell className="w-4 h-4 text-purple-400" />
          <span>Notification & Digest Preferences</span>
        </h3>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Weekly Progress Digest</span>
              <span className="text-slate-400">Receive weekly summaries of completed milestones & pipeline updates.</span>
            </div>

            <input
              type="checkbox"
              checked={settings.weeklyProgressDigest}
              onChange={(e) => setSettings({ ...settings, weeklyProgressDigest: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div>
              <span className="font-bold text-white block">Application Pipeline Alerts</span>
              <span className="text-slate-400">Alert when a bookmarked application reaches follow-up status.</span>
            </div>

            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

    </div>
  );
};
