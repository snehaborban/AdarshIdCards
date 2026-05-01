# src/app/

App shell and routing configuration. This layer handles application initialization, routing setup, and global providers.

## Structure

```
app/
├── router/           # Route definitions and route configuration
├── providers/        # App-wide providers (theme, auth context, query client)
├── layouts/          # Layout shells (PublicLayout, AdminLayout, etc.)
├── guards/           # Auth and access control guards
└── README.md
```

## Responsibilities

### router/

- Define all routes in `routes.tsx`
- Export route configuration for React Router
- Include nested routes for features
- Map feature pages to their routes

**Files to create:**

- `routes.tsx` — All route definitions
- `index.ts` — Export routes

### providers/

- App context providers (Auth, Theme, Query Client)
- Global state wrappers
- Initialize third-party providers

**Files to create:**

- `AuthProvider.tsx` — Auth context and login state
- `ThemeProvider.tsx` — Theme (light/dark) context
- `QueryProvider.tsx` — React Query setup
- `AppProviders.tsx` — Wrapper component that combines all providers
- `index.ts` — Exports

### layouts/

- PublicLayout (website pages, no sidebar)
- AdminLayout (dashboard pages, with sidebar)
- AuthLayout (login pages, centered)
- MobileLayout (mobile-specific layout)

**Files to create:**

- `PublicLayout.tsx` — For website pages
- `AdminLayout.tsx` — For dashboard with sidebar
- `AuthLayout.tsx` — For auth pages
- `MobileLayout.tsx` — Mobile-specific layout
- `index.ts` — Exports

### guards/

- ProtectedRoute component (auth check)
- RoleGuard component (role-based access)
- PublicOnlyRoute (redirect if already logged in)

**Files to create:**

- `ProtectedRoute.tsx` — Requires valid session
- `RoleGuard.tsx` — Requires specific role(s)
- `PublicOnlyRoute.tsx` — Prevents logged-in users
- `index.ts` — Exports

## Import Examples

```tsx
// In main.tsx or App.tsx
import { routes } from '@/app/router';
import { AppProviders } from '@/app/providers';
import { AdminLayout } from '@/app/layouts';
import { ProtectedRoute } from '@/app/guards';

// In route component
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
```

## Common Patterns

### Route definition pattern

```tsx
// app/router/routes.tsx
import { RouteObject } from 'react-router-dom';
import { AdminLayout, PublicLayout } from '@/app/layouts';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
    ],
  },
  {
    path: '/dashboard',
    element: <AdminLayout />,
    children: [
      { path: '', element: <Dashboard /> },
      { path: 'clients', element: <ManageClients /> },
    ],
  },
];
```

### Layout pattern

```tsx
// app/layouts/AdminLayout.tsx
export function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Topbar user={user} />
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
```

### Provider pattern

```tsx
// app/providers/AppProviders.tsx
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <QueryProvider>{children}</QueryProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
```

## Next Steps

1. Create `router/routes.tsx` with all 12 feature groups
2. Create `providers/AuthProvider.tsx` with login state
3. Create `layouts/AdminLayout.tsx` and `PublicLayout.tsx`
4. Create `guards/ProtectedRoute.tsx` for auth-required pages
5. Wire providers into `main.tsx`
