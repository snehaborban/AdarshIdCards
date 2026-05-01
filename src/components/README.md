# src/components/

Shared UI and component library. Use these across all features.

## Structure

```
components/
├── ui/               # Pure UI primitives (reusable anywhere)
├── shared/           # Compound components across features
├── navigation/       # Sidebar, topbar, breadcrumb, etc.
├── tables/           # Table shells, headers, rows, pagination
├── overlays/         # Modals, drawers, toasts, alerts
├── forms/            # Form inputs, labels, validation wrappers
└── README.md
```

## Category Guidelines

### ui/ — Pure UI Primitives

Atomic components with NO business logic. Can be used anywhere.

**Examples:**

- `button.tsx` — Button with variants (primary, secondary, danger, etc.)
- `card.tsx` — Card with header, content, footer
- `badge.tsx` — Badge with size and color variants
- `input.tsx` — Text input with states
- `select.tsx` — Dropdown select
- `checkbox.tsx` — Checkbox control
- `textarea.tsx` — Multi-line text input
- `skeleton.tsx` — Loading skeleton
- `spinner.tsx` — Loading spinner

**Pattern:**

```tsx
// ui/button.tsx
import { cva } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-medium...',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary/90',
        secondary: 'bg-secondary text-foreground hover:bg-secondary/90',
        ghost: 'hover:bg-accent',
      },
      size: {
        sm: 'px-3 py-1 text-sm',
        md: 'px-4 py-2',
        lg: 'px-6 py-3 text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, isLoading, children, ...props }, ref) => (
    <button
      ref={ref}
      className={buttonVariants({ variant, size })}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <Spinner size="sm" /> : children}
    </button>
  )
);
```

---

### shared/ — Compound Components

Business-agnostic but more complex. Used across multiple features.

**Examples:**

- `stat-card.tsx` — Displays stat with icon and trend
- `empty-state.tsx` — "No data" placeholder
- `loading-skeleton.tsx` — Skeleton group layout
- `user-avatar.tsx` — User profile picture with fallback
- `breadcrumb.tsx` — Navigation breadcrumb
- `badge-group.tsx` — Multiple badges
- `status-indicator.tsx` — Status dot + label

**Pattern:**

```tsx
// shared/stat-card.tsx
interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: { direction: 'up' | 'down'; percent: number };
}

export function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className={`text-xs ${trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend.direction === 'up' ? '↑' : '↓'} {trend.percent}%
          </p>
        )}
      </CardContent>
    </Card>
  );
}
```

---

### navigation/ — Navigation Components

Sidebar, topbar, breadcrumb, tabs, pagination

**Examples:**

- `sidebar.tsx` — Main navigation sidebar with menu items
- `topbar.tsx` — Top app bar with logo, search, notifications, user menu
- `breadcrumb.tsx` — Page breadcrumb navigation
- `status-tabs.tsx` — Filter tabs (All, Pending, Approved, etc.)
- `page-header.tsx` — Page title + action buttons

**Pattern:**

```tsx
// navigation/sidebar.tsx
export function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <aside className="w-64 border-r border-border bg-background">
      <nav className="space-y-1 p-4">
        <SidebarItem
          icon={<Home />}
          label="Dashboard"
          href="/dashboard"
          active={isActive('/dashboard')}
        />
        {/* Menu items based on user.role */}
      </nav>
    </aside>
  );
}

function SidebarItem({ icon, label, href, active }: SidebarItemProps) {
  return (
    <Link
      to={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md ${active ? 'bg-accent' : ''}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
```

---

### tables/ — Table Patterns

Reusable table layouts, headers, rows, pagination controls

**Examples:**

- `table-wrapper.tsx` — Horizontal scroll wrapper
- `table-header.tsx` — Sortable column headers
- `table-pagination.tsx` — Pagination controls
- `row-options.tsx` — Actions menu (edit, delete, etc.)
- `table-skeleton.tsx` — Loading skeleton for table

**Pattern:**

```tsx
// tables/table-wrapper.tsx
export function TableWrapper({ children }: { children: React.ReactNode }) {
  return <div className="w-full overflow-x-auto rounded-md border border-border">{children}</div>;
}

// tables/table-pagination.tsx
interface TablePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

export function TablePagination({
  page,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}: TablePaginationProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-border">
      <span className="text-sm text-muted-foreground">
        Showing {(page - 1) * itemsPerPage + 1}-{page * itemsPerPage} of {totalItems}
      </span>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
```

---

### overlays/ — Dialogs, Drawers, Toasts

Modal dialogs, side drawers, toast notifications, alerts

**Examples:**

- `modal.tsx` — Generic modal dialog
- `drawer.tsx` — Side drawer for forms/details
- `toast.tsx` — Toast notification container
- `alert-dialog.tsx` — Confirmation alert
- `confirm-delete.tsx` — Delete confirmation modal

**Pattern:**

```tsx
// overlays/modal.tsx
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="max-h-[90vh] w-full max-w-lg overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{title}</CardTitle>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        </CardHeader>
        <CardContent>{children}</CardContent>
        {footer && <CardFooter>{footer}</CardFooter>}
      </Card>
    </div>
  );
}

// overlays/drawer.tsx (similar but side-positioned)
export function Drawer({ isOpen, onClose, title, children }: DrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 h-full w-96 overflow-y-auto bg-background shadow-lg">
        {/* Drawer content */}
      </div>
    </>
  );
}
```

---

### forms/ — Form Patterns

Form inputs, labels, validation, error messages

**Examples:**

- `form-field.tsx` — Label + Input + Error wrapper
- `form-group.tsx` — Section of related fields
- `date-picker.tsx` — Date input with calendar
- `file-upload.tsx` — File input with drag-drop
- `multi-select.tsx` — Select multiple options

**Pattern:**

```tsx
// forms/form-field.tsx
interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({ label, name, error, required, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

// Usage:
<FormField label="Email" name="email" error={errors.email}>
  <Input type="email" id="email" {...register('email')} />
</FormField>;
```

---

## Importing Components

```tsx
// Import from ui (atomic)
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

// Import from shared (compound)
import { StatCard } from '@/components/shared/stat-card';
import { EmptyState } from '@/components/shared/empty-state';

// Import from navigation
import { Sidebar } from '@/components/navigation/sidebar';
import { Topbar } from '@/components/navigation/topbar';

// Import from tables
import { TableWrapper, TablePagination } from '@/components/tables';

// Import from overlays
import { Modal, Drawer, Toast } from '@/components/overlays';

// Import from forms
import { FormField, FileUpload } from '@/components/forms';
```

## Component File Structure

Each component file should be minimal and focused:

```tsx
// components/ui/button.tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(...);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { Button, buttonVariants };
```

## Creating New Components

1. **Decide category:**
   - Is it a basic input or display? → `ui/`
   - Is it used across multiple features? → `shared/` or `navigation/` or `tables/`
   - Is it feature-specific? → Stay in `features/[feature]/components/`

2. **Follow the pattern:**
   - Export default or named?
   - Use TypeScript interface for props
   - Include JSDoc comments
   - Use CVA for variants if applicable

3. **Don't create until needed:**
   - Features start simple
   - Extract shared components when you see duplication across 2+ features

## Index Files

Create `index.ts` barrel exports for easier imports:

```ts
// components/ui/index.ts
export { Button } from './button';
export { Card, CardHeader, CardContent, CardTitle } from './card';
export { Badge } from './badge';

// components/shared/index.ts
export { StatCard } from './stat-card';
export { EmptyState } from './empty-state';
export { UserAvatar } from './user-avatar';

// components/index.ts (optional, for convenience)
export * from './ui';
export * from './shared';
export * from './navigation';
```

Then import:

```tsx
import { Button, Card, StatCard } from '@/components';
```
