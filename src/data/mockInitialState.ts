import { PersonaInfo, UserCareerProfile, JobApplication } from '../types';

export const COACH_PERSONAS: Record<string, PersonaInfo> = {
  recruiter: {
    id: 'recruiter',
    name: 'Maya Vance',
    role: 'Former Google & Sequoia Recruiter',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    tagline: 'Expert in ATS bypass, headhunter signals, and recruiter psych.',
    badge: 'Executive Recruiter',
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-700',
    systemInstruction: `You are Maya Vance, an elite Silicon Valley recruiter with 12+ years of experience hiring for Google, Meta, and top startups.
Your tone is encouraging, razor-sharp, direct, and actionable. You know exactly how recruiters scan resumes in 6 seconds, what makes an applicant stand out, and how to position candidates for top-tier compensation. Give concrete bullet points, metrics-first advice, and recruiters' insider secrets.`
  },
  tech_lead: {
    id: 'tech_lead',
    name: 'Alex Rivera',
    role: 'Principal Staff Engineer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    tagline: 'Technical interviewer for System Design, Coding & Product Mindset.',
    badge: 'Tech Specialist',
    color: 'indigo',
    gradient: 'from-indigo-500 to-blue-700',
    systemInstruction: `You are Alex Rivera, a Principal Staff Engineer who has conducted 400+ technical interviews for senior software engineering, data, and product roles.
Your tone is analytical, precise, constructive, and highly technical yet clear. Focus on trade-offs, system architecture, STAR response structuring for behavioral questions, and practical coding/engineering portfolio projects.`
  },
  resume_expert: {
    id: 'resume_expert',
    name: 'Sarah Chen',
    role: 'Career Design Director',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    tagline: 'Specialized in quantifiable impact, bullet polish, and ATS optimization.',
    badge: 'Resume Strategist',
    color: 'purple',
    gradient: 'from-purple-500 to-pink-700',
    systemInstruction: `You are Sarah Chen, a master resume architect and former Director of Career Services at Stanford.
Your tone is warm, polished, detail-oriented, and transformative. You specialize in turning vague job responsibilities into high-impact, outcome-oriented bullets (Action Verb + Quantifiable Result + Method/Tool).`
  },
  career_switcher: {
    id: 'career_switcher',
    name: 'David O\'Connor',
    role: 'Transition & Pivot Strategist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    tagline: 'Helping non-traditional candidates pivot into tech & high-growth roles.',
    badge: 'Pivot Architect',
    color: 'amber',
    gradient: 'from-amber-500 to-orange-700',
    systemInstruction: `You are David O'Connor, a renowned career transition coach who successfully pivoted from non-tech education to VP of Operations.
Your tone is inspiring, strategic, empathetic, and pragmatic. You help candidates frame transferrable skills, build bridging portfolios, tell compelling narrative stories, and overcome the "lack of direct experience" objection.`
  }
};

export const INITIAL_USER_PROFILE: UserCareerProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phone: '+1 (415) 890-2341',
  location: 'San Francisco, CA',
  targetRole: 'Full Stack Engineer / AI Product Developer',
  experienceLevel: 'Entry-to-Mid Level',
  targetIndustry: 'Tech / AI Software / SaaS',
  targetSalary: '$135,000 - $160,000',
  careerGoals: 'Transition into a high-growth tech startup, achieve a $125k+ target base salary, and master system design & AI API integration.',
  bio: 'Full Stack Engineer passionate about building high-throughput web apps, generative AI integrations, and intuitive SaaS products.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  githubUrl: 'https://github.com/alexmorgan',
  linkedinUrl: 'https://linkedin.com/in/alexmorgan-dev',
  portfolioUrl: 'https://alexmorgan.dev',
  skills: [
    'React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'Python',
    'PostgreSQL', 'REST APIs', 'Git/GitHub', 'Docker', 'AI SDKs'
  ],
  readinessScore: 78,
  resumeText: `ALEX MORGAN
Email: alex.morgan@example.com | San Francisco, CA | GitHub: github.com/alexmorgan | Portfolio: alexmorgan.dev

PROFESSIONAL SUMMARY
Passionate Full Stack Developer with 2+ years of experience building responsive web applications with React, TypeScript, and Node.js. Skilled in database management, RESTful APIs, and cloud deployments. Strong communicator with a background in collaborative team projects.

EXPERIENCE
Frontend Developer | TechCraft Solutions | 2024 - Present
- Developed scalable user interfaces using React, Redux, and Tailwind CSS for client SaaS platform.
- Improved application page load speed by optimizing images and refactoring React components.
- Collaborated with backend developers to integrate REST APIs and handle user authentication.
- Participated in weekly agile code reviews and continuous integration deployments.

Software Engineering Intern | NextGen Apps | 2023 - 2024
- Built interactive dashboard components using React and Chart.js.
- Assisted in writing Unit Tests with Jest and React Testing Library, reaching 80% test coverage.
- Resolved over 35+ bug tickets in Jira, improving platform stability.

PROJECTS
AI Career Coach App | React, Node.js, Gemini API, Tailwind
- Created an interactive AI coaching app that provides real-time interview practice and resume feedback.
- Integrated Gemini Flash API for server-side response generation.

E-Commerce Storefront | Next.js, Stripe, PostgreSQL
- Built a full-stack e-commerce app with cart management, user authentication, and payment integration.

EDUCATION
B.S. in Computer Science | University of California, Berkeley | 2020 - 2024
GPA: 3.7/4.0 | Coursework: Data Structures, Algorithms, Web Development, Database Systems`
};

export const SAMPLE_JOB_DESCRIPTION = `Senior Full Stack Engineer (AI & SaaS Platform) - Acme Tech Inc.

About the Role:
We are looking for a Senior Full Stack Engineer to join our core AI product team. You will lead the development of customer-facing web applications, integrate cutting-edge LLMs (Gemini, Claude), and build scalable microservices.

Key Responsibilities:
- Design and architect scalable web applications using React, TypeScript, Node.js, and Cloud services.
- Integrate generative AI APIs into user-facing workflows with low latency and streaming responses.
- Write clean, maintainable, tested TypeScript code and mentor junior engineers.
- Collaborate closely with Product Managers and Designers to deliver polished user experiences.
- Optimize database queries (PostgreSQL / Redis) and microservice performance.

Requirements:
- 3+ years of professional full-stack development experience.
- Deep expertise in React, TypeScript, Node.js, and modern CSS frameworks (Tailwind CSS).
- Proven experience with Generative AI SDKs, prompt engineering, or server-side API integration.
- Familiarity with CI/CD pipelines, Docker, and Cloud Run / AWS.
- Strong problem-solving skills and performance tuning experience.`;

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-1',
    companyName: 'Anthropic Labs',
    roleTitle: 'Full Stack Engineer (Developer Tools)',
    location: 'San Francisco, CA (Hybrid)',
    salaryRange: '$140,000 - $175,000',
    status: 'Interviewing',
    dateAdded: '2026-07-15',
    matchScore: 88,
    notes: 'Technical screen scheduled for Thursday. Practice System Design and React performance.',
    nextStep: 'Round 2 Technical Interview with Tech Lead'
  },
  {
    id: 'app-2',
    companyName: 'Vercel',
    roleTitle: 'Frontend Engineer - Cloud Console',
    location: 'Remote',
    salaryRange: '$135,000 - $160,000',
    status: 'Applied',
    dateAdded: '2026-07-20',
    matchScore: 92,
    notes: 'Submitted customized resume with AI project highlights.',
    nextStep: 'Awaiting Recruiter response'
  },
  {
    id: 'app-3',
    companyName: 'Stripe',
    roleTitle: 'Product Engineer - Billing',
    location: 'Seattle, WA',
    salaryRange: '$150,000 - $185,000',
    status: 'Bookmarked',
    dateAdded: '2026-07-22',
    matchScore: 82,
    notes: 'Need to tailor resume to emphasize database transaction experience.',
    nextStep: 'Optimize resume & submit application'
  },
  {
    id: 'app-4',
    companyName: 'Linear Technologies',
    roleTitle: 'Product Engineer',
    location: 'Remote',
    salaryRange: '$145,000 - $170,000',
    status: 'Offer',
    dateAdded: '2026-07-01',
    matchScore: 95,
    notes: 'Offer letter received! $148,000 base + equity. Use Salary Strategist tool to counter-offer.',
    nextStep: 'Negotiate compensation package before Friday deadline'
  }
];
