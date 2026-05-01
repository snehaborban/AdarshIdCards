# src/types/

Shared TypeScript type definitions.

## Structure

```
types/
├── index.ts              # Main types barrel export
├── models.ts             # Domain models (User, Client, Card, etc.)
├── api.ts                # API request/response types
├── components.ts         # Component prop types
├── forms.ts              # Form-related types
└── README.md
```

## Organizing Types

Create one file per category:

### models.ts — Domain Models

```tsx
// types/models.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'owner' | 'client' | 'client_admin' | 'client_staff' | 'staff';
  is_active: boolean;
  avatar_url?: string;
  phone?: string;
  created_at: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  logo_url?: string;
  phone?: string;
  address?: string;
  total_cards: number;
  created_at: string;
}

export interface IDCard {
  id: string;
  client_id: string;
  employee_name: string;
  designation: string;
  photo_url: string;
  status: 'draft' | 'uploaded' | 'approved' | 'printed' | 'reprinted';
  created_at: string;
  printed_at?: string;
}

export interface PrintJob {
  id: string;
  client_id: string;
  total_cards: number;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  created_at: string;
  completed_at?: string;
}
```

### api.ts — API Request/Response Types

```tsx
// types/api.ts
export interface ListResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface PaginationParams {
  page: number;
  page_size: number;
}

export interface ErrorResponse {
  detail: string;
  errors?: Record<string, string[]>;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}
```

### components.ts — Component Prop Types

```tsx
// types/components.ts
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T]) => React.ReactNode;
}

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
```

### forms.ts — Form Types

```tsx
// types/forms.ts
export interface LoginFormData {
  email: string;
  password: string;
}

export interface CreateClientFormData {
  name: string;
  email: string;
  phone: string;
  logo: File | null;
}

export interface UpdateClientFormData extends Omit<CreateClientFormData, 'logo'> {
  logo?: File | null;
}
```

## Barrel Export

```tsx
// types/index.ts
export * from './models';
export * from './api';
export * from './components';
export * from './forms';
```

## Using Types

```tsx
import { User, Client, IDCard } from '@/types';
import type { LoginResponse } from '@/types';

// In services
export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    // ...
  },
};

// In components
interface DashboardProps {
  user: User;
  clients: Client[];
}

export function Dashboard({ user, clients }: DashboardProps) {
  // ...
}

// In hooks
export function useUser(): User | null {
  // ...
}
```

## Rules

- Use `interface` for objects, `type` for unions/primitives
- Export types from main `index.ts` for convenience
- Keep types colocated with their usage (models.ts for domain, forms.ts for forms)
- Don't create types for every component (use inline for simple props)
- Use discriminated unions for status types: `status: 'draft' | 'uploaded' | 'approved'`
- Mark optional fields with `?`: `avatar_url?: string`
- Use readonly for immutable fields: `readonly id: string`
