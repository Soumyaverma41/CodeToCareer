export type NavTab = 
  | 'jobs' 
  | 'dsa' 
  | 'aptitude' 
  | 'technical' 
  | 'companies' 
  | 'hr' 
  | 'tracker'
  | 'admin'
  | 'recruiter-candidates'
  | 'auth';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'candidate' | 'admin';
  college: string;
  company?: string;
  gradYear: string;
  degree: string;
  branch: string;
  cgpa: string;
  targetRoles: string[];
  skills: string[];
  phone: string;
  resumeName?: string;
  portfolioUrl?: string;
  avatarUrl?: string;
  solvedDsaIds?: string[];
  bookmarkedDsaIds?: string[];
  dsaNotes?: Record<string, string>;
  savedJobIds?: string[];
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Remote';
  experience: 'Freshers (0-1 yr)' | '1-3 years' | '3-5 years' | '5+ years';
  salary: string;
  skills: string[];
  postedDate: string;
  deadline: string;
  category: 'Software Engineering' | 'Frontend' | 'Backend' | 'Full Stack' | 'AI / ML' | 'Data Science' | 'Cloud / DevOps';
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  openings: number;
  featured?: boolean;
  postedBy?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  recruiterId?: string;
  jobTitle: string;
  company: string;
  location: string;
  applicantName: string;
  email: string;
  phone: string;
  appliedDate: string;
  status: 'Applied' | 'Reviewing' | 'Interview Round' | 'Offer' | 'Archived';
  resumeName: string;
  portfolioUrl?: string;
  applicantDegree?: string;
  applicantCgpa?: string;
  recruiterNotes?: string;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topicId: string;
  companies: string[];
  leetCodeUrl?: string;
  gfgUrl?: string;
  description: string;
  solutions: {
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
}

export interface DSATopic {
  id: string;
  title: string;
  description: string;
  iconName: string;
  problems: DSAProblem[];
}

export interface AptitudeQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  topic: string;
  category: 'Quantitative' | 'Logical Reasoning' | 'Verbal Ability';
  difficulty: Difficulty;
}

export interface AptitudeTopicSummary {
  id: string;
  title: string;
  category: 'Quantitative' | 'Logical Reasoning' | 'Verbal Ability';
  icon: string;
  summary: string;
  keyFormulas: { formula: string; note: string }[];
  tips: string[];
}

export interface TechnicalConcept {
  id: string;
  subject: 'Operating Systems' | 'DBMS & SQL' | 'Computer Networks' | 'OOPs Concepts' | 'System Design';
  title: string;
  summary: string;
  keyPoints: string[];
  codeSnippet?: {
    language: string;
    code: string;
  };
  interviewQA: {
    question: string;
    answer: string;
    importance: 'High' | 'Very High' | 'Crucial';
  }[];
}

export interface CompanyProcess {
  id: string;
  name: string;
  logo: string;
  tier: 'Product Giants (FAANG+)' | 'High Growth / FinTech' | 'IT & Consulting Services';
  headquarters: string;
  averagePackage: string;
  rolesHired: string[];
  eligibility: {
    cgpa: string;
    backlogs: string;
    eligibleBranches: string[];
    gapYears: string;
  };
  examPattern: {
    roundName: string;
    duration: string;
    questionsCount: string;
    description: string;
    markingScheme: string;
  }[];
  rounds: {
    roundNumber: number;
    title: string;
    type: 'Online Assessment' | 'Technical Round' | 'System Design' | 'Techno-Managerial' | 'HR / Leadership';
    description: string;
    keyAreas: string[];
  }[];
  frequentlyAskedDSA: string[];
  interviewTips: string[];
  cultureNotes: string;
}

export interface HRQuestion {
  id: string;
  category: 'Behavioral' | 'Leadership & Conflict' | 'Introduction' | 'Company Fit' | 'Scenario Based';
  question: string;
  whyAsked: string;
  starFramework: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  sampleAnswer: string;
  dos: string[];
  donts: string[];
}
