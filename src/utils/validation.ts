import { z } from 'zod';

// Auth validation schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Contact validation schemas
export const contactSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  tags: z.array(z.string()).optional(),
  customFields: z.record(z.string(), z.string()).optional(),
});

export const bulkImportSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size > 0, 'File is required'),
  hasHeader: z.boolean().default(true),
  emailColumn: z.string().min(1, 'Email column is required'),
  firstNameColumn: z.string().optional(),
  lastNameColumn: z.string().optional(),
});

// Campaign validation schemas
export const campaignSchema = z.object({
  name: z.string().min(1, 'Campaign name is required'),
  subject: z.string().min(1, 'Subject line is required'),
  fromName: z.string().min(1, 'From name is required'),
  fromEmail: z.string().email('Invalid from email'),
  replyTo: z.string().email('Invalid reply-to email'),
  templateId: z.string().min(1, 'Template is required'),
  recipientLists: z.array(z.string()).min(1, 'At least one recipient list is required'),
  scheduledAt: z.date().optional(),
});

// Template validation schemas
export const templateSchema = z.object({
  name: z.string().min(1, 'Template name is required'),
  subject: z.string().min(1, 'Subject line is required'),
  htmlContent: z.string().min(1, 'HTML content is required'),
  textContent: z.string().min(1, 'Text content is required'),
  previewText: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  variables: z.array(z.object({
    name: z.string().min(1, 'Variable name is required'),
    description: z.string().optional(),
    defaultValue: z.string().optional(),
    required: z.boolean().default(false),
  })).optional(),
});

// Search and filter schemas
export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  status: z.string().optional(),
  tags: z.array(z.string()).optional(),
  dateRange: z.object({
    start: z.date(),
    end: z.date(),
  }).optional(),
});

// File validation
export const fileValidation = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
  maxFiles: 1,
};

export const validateFile = (file: File) => {
  if (file.size > fileValidation.maxSize) {
    return 'File size must be less than 5MB';
  }
  
  if (!fileValidation.allowedTypes.includes(file.type)) {
    return 'File must be CSV or Excel format';
  }
  
  return null;
};

// Email validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password strength validation
export const validatePasswordStrength = (password: string) => {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const strength = [minLength, hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar]
    .filter(Boolean).length;

  return {
    strength,
    isValid: strength >= 4,
    checks: {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
    },
  };
};
