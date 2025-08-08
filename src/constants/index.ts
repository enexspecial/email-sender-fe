// Application constants
export const APP_NAME = 'Bulk Email Sender';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  contacts: {
    list: '/contacts',
    create: '/contacts',
    update: (id: string) => `/contacts/${id}`,
    delete: (id: string) => `/contacts/${id}`,
    import: '/contacts/import',
    export: '/contacts/export',
  },
  campaigns: {
    list: '/campaigns',
    create: '/campaigns',
    update: (id: string) => `/campaigns/${id}`,
    delete: (id: string) => `/campaigns/${id}`,
    send: (id: string) => `/campaigns/${id}/send`,
    pause: (id: string) => `/campaigns/${id}/pause`,
    resume: (id: string) => `/campaigns/${id}/resume`,
    duplicate: (id: string) => `/campaigns/${id}/duplicate`,
    analytics: (id: string) => `/campaigns/${id}/analytics`,
  },
  templates: {
    list: '/templates',
    create: '/templates',
    update: (id: string) => `/templates/${id}`,
    delete: (id: string) => `/templates/${id}`,
    duplicate: (id: string) => `/templates/${id}/duplicate`,
  },
  analytics: {
    dashboard: '/analytics/dashboard',
    campaigns: '/analytics/campaigns',
    contacts: '/analytics/contacts',
  },
  user: {
    profile: '/user/profile',
    settings: '/user/settings',
  },
};

// Navigation items
export const NAVIGATION_ITEMS = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: 'LayoutDashboard',
    description: 'Overview of your email campaigns and analytics',
  },
  {
    title: 'Contacts',
    href: '/contacts',
    icon: 'Users',
    description: 'Manage your contact lists and subscribers',
  },
  {
    title: 'Campaigns',
    href: '/campaigns',
    icon: 'Mail',
    description: 'Create and manage email campaigns',
  },
  {
    title: 'Templates',
    href: '/templates',
    icon: 'FileText',
    description: 'Design and manage email templates',
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: 'BarChart3',
    description: 'View detailed campaign analytics and reports',
  },
];

// Campaign status options
export const CAMPAIGN_STATUS_OPTIONS = [
  { label: 'Draft', value: 'draft', color: 'gray' },
  { label: 'Scheduled', value: 'scheduled', color: 'blue' },
  { label: 'Sending', value: 'sending', color: 'yellow' },
  { label: 'Sent', value: 'sent', color: 'green' },
  { label: 'Paused', value: 'paused', color: 'orange' },
];

// Contact status options
export const CONTACT_STATUS_OPTIONS = [
  { label: 'Active', value: 'active', color: 'green' },
  { label: 'Unsubscribed', value: 'unsubscribed', color: 'red' },
  { label: 'Bounced', value: 'bounced', color: 'orange' },
];

// Template categories
export const TEMPLATE_CATEGORIES = [
  'Newsletter',
  'Promotional',
  'Welcome',
  'Transactional',
  'Announcement',
  'Event',
  'Custom',
];

// Chart colors
export const CHART_COLORS = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#06B6D4',
  purple: '#8B5CF6',
  pink: '#EC4899',
  yellow: '#EAB308',
  gray: '#9CA3AF',
};

// Date formats
export const DATE_FORMATS = {
  display: 'MMM dd, yyyy',
  input: 'yyyy-MM-dd',
  time: 'HH:mm',
  datetime: 'MMM dd, yyyy HH:mm',
  relative: 'relative',
};

// Pagination
export const PAGINATION = {
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
  maxPageSize: 100,
};

// File upload limits
export const UPLOAD_LIMITS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  maxFiles: 1,
  allowedTypes: ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
};

// Email validation
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Local storage keys
export const STORAGE_KEYS = {
  auth: 'auth_token',
  user: 'user_data',
  theme: 'theme_preference',
  sidebar: 'sidebar_state',
  filters: 'saved_filters',
};

// Error messages
export const ERROR_MESSAGES = {
  network: 'Network error. Please check your connection.',
  unauthorized: 'You are not authorized to perform this action.',
  forbidden: 'Access denied.',
  notFound: 'The requested resource was not found.',
  serverError: 'Server error. Please try again later.',
  validation: 'Please check your input and try again.',
  fileUpload: 'File upload failed. Please try again.',
  emailInvalid: 'Please enter a valid email address.',
  passwordWeak: 'Password is too weak. Please choose a stronger password.',
  required: 'This field is required.',
  minLength: (min: number) => `Must be at least ${min} characters.`,
  maxLength: (max: number) => `Must be no more than ${max} characters.`,
};

// Success messages
export const SUCCESS_MESSAGES = {
  contactCreated: 'Contact created successfully.',
  contactUpdated: 'Contact updated successfully.',
  contactDeleted: 'Contact deleted successfully.',
  contactsImported: 'Contacts imported successfully.',
  campaignCreated: 'Campaign created successfully.',
  campaignUpdated: 'Campaign updated successfully.',
  campaignDeleted: 'Campaign deleted successfully.',
  campaignSent: 'Campaign sent successfully.',
  templateCreated: 'Template created successfully.',
  templateUpdated: 'Template updated successfully.',
  templateDeleted: 'Template deleted successfully.',
  profileUpdated: 'Profile updated successfully.',
  settingsSaved: 'Settings saved successfully.',
};

// Loading states
export const LOADING_STATES = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error',
};

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Animation durations
export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Z-index layers
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
};
