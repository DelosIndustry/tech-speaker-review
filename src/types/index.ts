// User & Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  plan: SubscriptionPlan;
  createdAt: string;
  paperCount: number;
  monthlyLimit: number;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Paper & Briefing Types
export interface Paper {
  id: string;
  userId: string;
  title: string;
  authors: string[];
  date: string;
  abstract: string;
  tags: string[];
  category: string;
  progress: number;
  sourceUrl?: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
  status: PaperStatus;
}

export type PaperStatus = 'uploading' | 'processing' | 'ready' | 'error';

export interface BriefingSection {
  id: string;
  title: string;
  level: number;
  content?: string;
}

export interface Briefing {
  paperId: string;
  tldr: string[];
  sections: BriefingSection[];
  content: {
    title: string;
    authors: string[];
    date: string;
    body: string;
  };
  generatedAt: string;
}

// Chat & AI Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sectionContext?: string;
}

export interface AIConversation {
  paperId: string;
  messages: ChatMessage[];
  lastUpdated: string;
}

// Subscription & Pricing Types
export interface PricingPlan {
  id: SubscriptionPlan;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  paperLimit: number;
  aiQueries: number;
  popular?: boolean;
}

// Upload Types
export interface UploadProgress {
  status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error';
  progress: number;
  message?: string;
  paperId?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface ResetPasswordFormData {
  email: string;
}

export interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
  token: string;
}

// Filter & Search Types
export interface PaperFilters {
  category: string;
  status: PaperStatus | 'all';
  searchQuery: string;
  sortBy: 'date' | 'title' | 'progress';
  sortOrder: 'asc' | 'desc';
}
