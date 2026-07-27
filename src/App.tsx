import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { AuthViews } from './components/AuthViews';
import { DashboardView } from './components/DashboardView';
import { ChatView } from './components/ChatView';
import { ResumeView } from './components/ResumeView';
import { CoverLetterView } from './components/CoverLetterView';
import { SkillGapView } from './components/SkillGapView';
import { InterviewView } from './components/InterviewView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { RoadmapView } from './components/RoadmapView';
import { SalaryView } from './components/SalaryView';
import { TrackerView } from './components/TrackerView';
import { ProfileViewPage } from './components/ProfileViewPage';
import { SettingsView } from './components/SettingsView';
import { NotFoundView } from './components/NotFoundView';
import { ProfileModal } from './components/ProfileModal';
import { Footer } from './components/Footer';
import { ToastProvider } from './components/ui/Toast';

import { INITIAL_USER_PROFILE, INITIAL_APPLICATIONS } from './data/mockInitialState';
import { UserCareerProfile, JobApplication } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [userProfile, setUserProfile] = useState<UserCareerProfile>(INITIAL_USER_PROFILE);
  const [applications, setApplications] = useState<JobApplication[]>(INITIAL_APPLICATIONS);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  const handleUpdateProfileResume = (newResumeText: string) => {
    setUserProfile(prev => ({
      ...prev,
      resumeText: newResumeText,
      readinessScore: Math.min(100, prev.readinessScore + 3)
    }));
  };

  const handleAddApplication = (newApp: JobApplication) => {
    setApplications(prev => [newApp, ...prev]);
  };

  const handleUpdateApplicationStatus = (id: string, status: JobApplication['status']) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleDeleteApplication = (id: string) => {
    setApplications(prev => prev.filter(a => a.id !== id));
  };

  const handleAuthSuccess = (email: string, name: string) => {
    setIsLoggedIn(true);
    setUserProfile(prev => ({ ...prev, name }));
    setActiveTab('dashboard');
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#F8F7FF] text-[#1E1E2D] flex flex-col font-sans selection:bg-[#7C3AED] selection:text-white">
        
        {/* SaaS Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userProfile={userProfile}
          onOpenProfile={() => setShowProfileModal(true)}
          isLoggedIn={isLoggedIn}
        />

        {/* Primary Workspace View Switcher */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeTab === 'landing' && (
            <LandingView
              onGetStarted={() => setActiveTab('dashboard')}
              onLogin={() => setActiveTab('login')}
            />
          )}

          {(activeTab === 'login' || activeTab === 'signup') && (
            <AuthViews
              mode={activeTab as 'login' | 'signup'}
              onAuthSuccess={handleAuthSuccess}
              onSwitchMode={(m) => setActiveTab(m)}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              setActiveTab={setActiveTab}
              userProfile={userProfile}
              applications={applications}
              onOpenProfile={() => setShowProfileModal(true)}
            />
          )}

          {activeTab === 'coach' && (
            <ChatView userProfile={userProfile} />
          )}

          {activeTab === 'resume' && (
            <ResumeView
              userProfile={userProfile}
              onUpdateProfileResume={handleUpdateProfileResume}
            />
          )}

          {activeTab === 'cover-letter' && (
            <CoverLetterView userProfile={userProfile} />
          )}

          {activeTab === 'skill-gap' && (
            <SkillGapView userProfile={userProfile} />
          )}

          {activeTab === 'interview' && (
            <InterviewView userProfile={userProfile} />
          )}

          {activeTab === 'study-planner' && (
            <StudyPlannerView userProfile={userProfile} />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView userProfile={userProfile} />
          )}

          {activeTab === 'salary' && (
            <SalaryView userProfile={userProfile} />
          )}

          {activeTab === 'tracker' && (
            <TrackerView
              applications={applications}
              onAddApplication={handleAddApplication}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              onDeleteApplication={handleDeleteApplication}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileViewPage
              userProfile={userProfile}
              onSaveProfile={(updated) => setUserProfile(updated)}
              onOpenEditModal={() => setShowProfileModal(true)}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView />
          )}

          {(activeTab === '404' || ![
            'landing', 'login', 'signup', 'dashboard', 'coach', 'resume', 
            'cover-letter', 'skill-gap', 'interview', 'study-planner', 
            'roadmap', 'salary', 'tracker', 'profile', 'settings'
          ].includes(activeTab)) && (
            <NotFoundView onGoHome={() => setActiveTab('dashboard')} />
          )}
        </main>

        {/* Footer */}
        <Footer />

        {/* Profile Setup Modal */}
        {showProfileModal && (
          <ProfileModal
            userProfile={userProfile}
            onSaveProfile={(updated) => setUserProfile(updated)}
            onClose={() => setShowProfileModal(false)}
          />
        )}

      </div>
    </ToastProvider>
  );
}


