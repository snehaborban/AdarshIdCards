# src/lib/

Utility functions, helpers, constants, validators, and formatters.

## Structure

```
lib/
├── utils.ts              # General utilities
├── constants.ts          # App-wide constants
├── formatters.ts         # Date, number, text formatting
├── validators.ts         # Form and data validation
├── api-client.ts         # HTTP client (shared with services)
├── classnames.ts         # CSS class utilities
└── README.md
```

## utils.ts — General Utilities

```tsx
// lib/utils.ts

// Deep clone object
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Merge objects
export function mergeObjects<T extends object>(base: T, override: Partial<T>): T {
  return { ...base, ...override };
}

// Group array by key
export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  return arr.reduce(
    (groups, item) => {
      const groupKey = String(item[key]);
      if (!groups[groupKey]) groups[groupKey] = [];
      groups[groupKey].push(item);
      return groups;
    },
    {} as Record<string, T[]>
  );
}

// Flatten nested array
export function flatten<T>(arr: T[][]): T[] {
  return arr.flat();
}

// Unique values
export function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

// Wait/sleep
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Retry logic
export async function retry<T>(fn: () => Promise<T>, maxAttempts = 3, delayMs = 1000): Promise<T> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      await sleep(delayMs);
    }
  }
  throw new Error('Retry failed');
}

// Safely parse JSON
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}
```

## constants.ts — App Constants

```tsx
// lib/constants.ts

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
export const API_TIMEOUT = 30000;

export const ROLES = {
  OWNER: 'owner',
  CLIENT: 'client',
  CLIENT_ADMIN: 'client_admin',
  CLIENT_STAFF: 'client_staff',
  STAFF: 'staff',
} as const;

export const CARD_STATUS = {
  DRAFT: 'draft',
  UPLOADED: 'uploaded',
  APPROVED: 'approved',
  PRINTED: 'printed',
  REPRINTED: 'reprinted',
} as const;

export const PRINT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

export const TOAST_DURATION = {
  SHORT: 2000,
  NORMAL: 3000,
  LONG: 5000,
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
} as const;
```

## formatters.ts — Formatting Utilities

```tsx
// lib/formatters.ts

// Format date
export function formatDate(date: string | Date, format = 'MMM DD, YYYY'): string {
  // Using a library like date-fns
  // This is a placeholder
  return new Date(date).toLocaleDateString();
}

// Format date/time
export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString();
}

// Format currency
export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value);
}

// Format number
export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Format percentage
export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

// Truncate text
export function truncate(text: string, maxLength = 50): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

// Capitalize
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// Title case
export function titleCase(text: string): string {
  return text
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
}

// Slugify
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\\w\\-]/g, '');
}
```

## validators.ts — Validation Logic

```tsx
// lib/validators.ts

// Email validation
export function isValidEmail(email: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}

// Phone validation
export function isValidPhone(phone: string): boolean {
  return /^[\\d\\s\\-\\+\\(\\)]{10,}$/.test(phone);
}

// Password strength
export function getPasswordStrength(password: string): 'weak' | 'medium' | 'strong' {
  if (password.length < 8) return 'weak';
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const strength = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  return strength >= 3 ? 'strong' : 'medium';
}

// URL validation
export function isValidURL(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Credit card validation (Luhn)
export function isValidCreditCard(cc: string): boolean {
  const digits = cc.replace(/\\D/g, '');
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let digit = parseInt(digits[i], 10);
    if ((digits.length - i) % 2 === 0) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}
```

## api-client.ts — HTTP Client

```tsx
// lib/api-client.ts
import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from './constants';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/auth/login';
    }
    throw error;
  }
);

export { apiClient };
```

## classnames.ts — CSS Utilities

```tsx
// lib/classnames.ts

// Simple class combining (alternative to clsx)
export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Conditional classes
export function conditionalClasses(base: string, conditions: Record<string, boolean>): string {
  const classes = [base];
  Object.entries(conditions).forEach(([className, condition]) => {
    if (condition) classes.push(className);
  });
  return classes.join(' ');
}
```

## Usage

```tsx
import { formatDate, formatCurrency } from '@/lib/formatters';
import { isValidEmail } from '@/lib/validators';
import { groupBy, unique } from '@/lib/utils';
import { ROLES, CARD_STATUS } from '@/lib/constants';
import { cn } from '@/lib/classnames';

// In component
export function CardPrice({ price }: { price: number }) {
  return <span className="text-lg font-bold">{formatCurrency(price)}</span>;
}

// In form validation
const email = userInput;
if (!isValidEmail(email)) {
  showError('Invalid email address');
}

// In utils
const groups = groupBy(cards, 'status');
const uniqueStatuses = unique(Object.keys(groups));
```
