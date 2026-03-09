// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'freelancer' | 'company';
  location?: string;
  timezone?: string;
  verified: boolean;
}

export interface Freelancer extends User {
  role: 'freelancer';
  title: string;
  hourlyRate: number;
  skills: Skill[];
  portfolio: Project[];
  stats: FreelancerStats;
  availability: 'available' | 'busy' | 'unavailable';
}

export interface Company extends User {
  role: 'company';
  companyName: string;
  industry: string;
  size: string;
  website?: string;
  stats: CompanyStats;
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'expert';
  endorsements: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  technologies: string[];
  link?: string;
}

export interface FreelancerStats {
  jobSuccess: number;
  totalEarnings: number;
  totalProjects: number;
  hourlyRate: number;
  responseRate: number;
  clientSatisfaction: number;
  onTimeDelivery: number;
}

export interface CompanyStats {
  totalHired: number;
  activeBudget: number;
  pendingInvoices: number;
  openPositions: number;
}

// Mission Types
export interface Mission {
  id: string;
  title: string;
  description: string;
  status: MissionStatus;
  priority: 'low' | 'medium' | 'high';
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  deadline: string;
  skills: string[];
  client?: Company;
  freelancer?: Freelancer;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export type MissionStatus = 'draft' | 'open' | 'in_progress' | 'in_review' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  missionId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee?: User;
  dueDate?: string;
  timeSpent: number;
  createdAt: string;
}

// Message Types
export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: User;
  content: string;
  type: 'text' | 'file' | 'system';
  attachments?: Attachment[];
  createdAt: string;
  read: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

// Payment Types
export interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'withdrawal' | 'deposit';
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  description: string;
  project?: string;
  date: string;
  paymentMethod?: string;
}

export interface Wallet {
  balance: number;
  currency: string;
  pendingMilestones: number;
  totalWithdrawn: number;
}

// Analytics Types
export interface PerformanceMetrics {
  workQualityScore: number;
  reliabilityIndex: number;
  responseTime: number;
  clientRetention: number;
  marketRelevance: number;
  proposalAcceptance: number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
}

export interface AIRecommendation {
  id: string;
  type: 'skill' | 'rate' | 'portfolio' | 'general';
  title: string;
  description: string;
  actionText: string;
  priority: 'low' | 'medium' | 'high';
}

// Contract Types
export interface Contract {
  id: string;
  missionId: string;
  title: string;
  client: Company;
  freelancer: Freelancer;
  terms: ContractTerms;
  status: 'draft' | 'sent' | 'signed_by_client' | 'signed_by_freelancer' | 'active' | 'completed';
  createdAt: string;
  signedAt?: string;
  clientSignedAt?: string;
  freelancerSignedAt?: string;
}

export interface ContractTerms {
  startDate: string;
  endDate: string;
  paymentTerms: string;
  milestones: Milestone[];
  deliverables: string[];
  additionalClauses?: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'approved' | 'paid';
}

// Notification Types
export interface Notification {
  id: string;
  type: 'mission' | 'message' | 'payment' | 'contract' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

// AI Analysis Types
export interface BehavioralAnalysis {
  regularity: number;
  timeManagement: number;
  stressLevel: number;
  communication: number;
  reliability: number;
  engagement: number;
  deadlineAdherence: number;
}

export interface SkillAssessment {
  skill: string;
  currentLevel: number;
  trend: 'improving' | 'stable' | 'declining';
  recommendations: string[];
}
