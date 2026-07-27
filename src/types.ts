/**
 * CareerPilot AI - Type Definitions
 */

export type CoachPersona = 'recruiter' | 'tech_lead' | 'resume_expert' | 'career_switcher';

export interface PersonaInfo {
  id: CoachPersona;
  name: string;
  role: string;
  avatar: string;
  tagline: string;
  badge: string;
  color: string;
  gradient: string;
  systemInstruction: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'coach';
  personaId?: CoachPersona;
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface GrammarSuggestion {
  issue: string;
  fix: string;
  impact: string;
}

export interface ResumeAnalysisResult {
  resumeScore: number;
  atsScore: number;
  matchScore: number;
  impactScore?: number;
  formattingScore?: number;
  executiveSummary: string;
  keyStrengths: string[];
  criticalGaps: string[];
  missingKeywords: string[];
  grammarSuggestions: GrammarSuggestion[];
  improvementTips: string[];
  professionalRecommendations: string[];
  bulletImprovements: {
    original: string;
    improved: string;
    reasoning: string;
  }[];
  atsFormattingAdvice: string[];
}

export interface InterviewQuestion {
  id: string;
  category: 'Behavioral' | 'Technical' | 'Situational' | 'Culture' | 'System Design' | 'HR' | 'Coding';
  question: string;
  difficulty: 'Junior' | 'Mid' | 'Senior';
  context: string;
  keyCriteria: string[];
  sampleStarResponse: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

export interface InterviewEvaluation {
  overallScore: number;
  starScore: {
    situation: number;
    task: number;
    action: number;
    result: number;
  };
  keyStrengths: string[];
  areasToImprove: string[];
  revisedKillerResponse: string;
  deliveryTips: string[];
}

export interface RoadmapPhase {
  phaseTitle: string;
  timeframe: string;
  focusArea: string;
  milestones: {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    category: 'Skill' | 'Project' | 'Certification' | 'Networking';
  }[];
  recommendedProjects: string[];
  keyResources: string[];
}

export interface CareerRoadmap {
  targetRole: string;
  industry: string;
  readinessScore: number;
  estimatedMonthsToGoal: number;
  phases: RoadmapPhase[];
  keySkillsRequired: string[];
}

export interface SalaryInsight {
  jobTitle: string;
  location: string;
  experienceLevel: string;
  baseSalaryRange: {
    p25: number;
    p50: number;
    p75: number;
    p90: number;
  };
  totalCompEstimate: number;
  marketDemand: 'High' | 'Moderate' | 'Very High';
  keyPerksToNegotiate: string[];
  negotiationEmailTemplate: string;
  counterScript: string;
}

export interface JobApplication {
  id: string;
  companyName: string;
  roleTitle: string;
  location: string;
  salaryRange: string;
  status: 'Bookmarked' | 'Applied' | 'Interviewing' | 'Offer' | 'Archived';
  dateAdded: string;
  matchScore: number;
  notes: string;
  nextStep: string;
}

export interface LearningGoalItem {
  id: string;
  title: string;
  category: string;
  targetDate: string;
  completed: boolean;
  progressPct: number;
}

export interface CompletedTaskRecord {
  id: string;
  title: string;
  category: 'Study Plan' | 'Mock Interview' | 'Resume' | 'Application' | 'General';
  completedAt: string;
  xpEarned: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
  xpValue: number;
}

export interface UserCareerProfile {
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  targetRole: string;
  experienceLevel: string;
  targetIndustry: string;
  targetSalary?: string;
  careerGoals: string;
  resumeText: string;
  skills: string[];
  readinessScore: number;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  bio?: string;
}

export interface CoverLetterResult {
  subjectLine: string;
  greeting: string;
  openingParagraph: string;
  bodyParagraphs: string[];
  highlightBullets: string[];
  closingParagraph: string;
  callToActionHook: string;
  matchScore: number;
}

export interface CriticalMissingSkill {
  skillName: string;
  category: 'Technical' | 'System Design' | 'Domain' | 'Soft Skill';
  importance: 'High' | 'Critical' | 'Medium';
  timeToAcquire: string;
  recommendedAction: string;
}

export interface LearningResource {
  title: string;
  type: 'Course' | 'Book' | 'Documentation' | 'Project' | 'Certification';
  provider: string;
  description: string;
}

export interface CareerRoadmapStep {
  stepNumber: number;
  phaseName: string;
  timeframe: string;
  milestones: string[];
  keyDeliverable: string;
}

export interface SkillGapResult {
  overallMatchScore: number;
  targetRole: string;
  dreamCareer?: string;
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Challenging' | 'Expert';
  estimatedLearningTime: string;
  currentSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  criticalMissingSkills: CriticalMissingSkill[];
  learningResources: LearningResource[];
  careerRoadmap: CareerRoadmapStep[];
  marketTrendsToWatch: string[];
  topLearningPathways: string[];
}

export interface StudyTask {
  id?: string;
  day: string;
  taskTitle: string;
  category?: 'Core Theory' | 'Hands-on Coding' | 'System Design' | 'Project Build' | 'Review';
  durationMinutes: number;
  completed: boolean;
}

export interface WeeklyStudyModule {
  weekNumber: number;
  theme: string;
  summary: string;
  dailyTasks: StudyTask[];
  weeklyMilestoneProject: string;
  keyResources: string[];
}

export interface MonthlyProgressStep {
  monthNumber: number;
  monthTitle: string;
  focusArea: string;
  targetMilestones: string[];
  expectedProgressPct: number;
}

export interface CalendarStudyEvent {
  id: string;
  dateStr: string;
  dayOfWeek: string;
  title: string;
  category: 'Core Theory' | 'Hands-on Coding' | 'System Design' | 'Project Build' | 'Review';
  durationMinutes: number;
  completed: boolean;
}

export interface StudyPlanResult {
  title: string;
  targetRole: string;
  studyGoal?: string;
  hoursPerDay?: number;
  hoursPerWeek?: number;
  deadlineDate?: string;
  totalHoursEstimated: number;
  completedHours?: number;
  weeklyModules: WeeklyStudyModule[];
  monthlyProgress?: MonthlyProgressStep[];
  calendarEvents?: CalendarStudyEvent[];
}

export interface UserSettings {
  emailNotifications: boolean;
  weeklyProgressDigest: boolean;
  aiModel: string;
  themeMode: 'dark' | 'light' | 'system';
  autoSaveDrafts: boolean;
  displayDensity: 'comfortable' | 'compact';
}

