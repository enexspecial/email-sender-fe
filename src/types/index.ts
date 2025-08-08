// Core application types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Contact {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  tags: string[];
  status: 'active' | 'unsubscribed' | 'bounced';
  createdAt: Date;
  lastEngaged?: Date;
  customFields?: Record<string, string>;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  previewText: string;
  category: string;
  variables: TemplateVariable[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateVariable {
  name: string;
  description: string;
  defaultValue: string;
  required: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  replyTo: string;
  templateId: string;
  recipientLists: string[];
  scheduledAt?: Date;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused';
  createdAt: Date;
  sentAt?: Date;
  totalRecipients?: number;
  sentCount?: number;
  openCount?: number;
  clickCount?: number;
  bounceCount?: number;
  unsubscribeCount?: number;
}

export interface CampaignAnalytics {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
  unsubscribed: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  unsubscribeRate: number;
  deliveryRate: number;
}

export interface DashboardStats {
  totalContacts: number;
  campaignsSent: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  totalEmailsSent: number;
  activeSubscribers: number;
}

export interface AuthForm {
  email: string;
  password: string;
  confirmPassword?: string;
  firstName?: string;
  lastName?: string;
}

export interface ContactFormData {
  email: string;
  firstName: string;
  lastName: string;
  tags: string[];
  customFields?: Record<string, string>;
}

export interface CampaignFormData {
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  replyTo: string;
  templateId: string;
  recipientLists: string[];
  scheduledAt?: Date;
}

export interface TemplateFormData {
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  previewText: string;
  category: string;
  variables: TemplateVariable[];
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// UI Component types
export interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface TableColumn<T> {
  key: string;
  header: string;
  accessor: (item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

// State management types
export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

// Chart and analytics types
export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface TimeSeriesData {
  date: string;
  value: number;
}

export interface GeographicData {
  country: string;
  count: number;
}

export interface DeviceBreakdown {
  device: string;
  count: number;
  percentage: number;
}

// Form validation schemas
export interface ValidationSchema {
  [key: string]: unknown;
}

// File upload types
export interface FileUpload {
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

// Search and filter types
export interface SearchFilters {
  query: string;
  status?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface ContactFilters extends SearchFilters {
  status?: 'active' | 'unsubscribed' | 'bounced';
  tags?: string[];
}

export interface CampaignFilters extends SearchFilters {
  status?: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused';
  dateRange?: {
    start: Date;
    end: Date;
  };
}
