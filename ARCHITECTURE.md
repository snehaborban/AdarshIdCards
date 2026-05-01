# Adarsh ID Cards Web — React Frontend Architecture

This is the complete React/Vite frontend for the Adarsh ID Cards system. It's organized into modular features with a clear architecture that mirrors the Django backend's URL structure.

## 🚀 Quick Start

```bash
# Install dependencies (already done)
npm install

# Start dev server
npm run dev
# Opens at http://127.0.0.1:5173

# Build for production
npm run build

# Run type checking
npm run typecheck

# Format code
npm run format

# Lint code
npm run lint
```

## 📁 Project Structure

The project is organized in layers:

```
Adarsh ID Cards Web/
├── src/
│   ├── app/              # App shell, routing, providers
│   ├── features/         # 12 route groups (business features)
│   ├── components/       # Shared UI components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API service layer
│   ├── store/            # Global state (Zustand/Redux)
│   ├── lib/              # Utilities, helpers, constants
│   ├── types/            # Shared TypeScript types
│   ├── styles/           # Global CSS, theme, tokens
│   ├── assets/           # SVGs, illustrations
│   ├── main.tsx          # Entry point
│   └── index.css         # Tailwind + base styles
├── docs/
│   ├── guides/           # How-to guides
│   ├── architecture/     # Architecture decisions
│   └── migrations/       # Django → React mapping
├── public/
│   ├── assets/           # Brand images
│   ├── fonts/            # Saira and other fonts
│   ├── website/          # Website images
│   └── favicon.svg
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind configuration
├── package.json          # Dependencies
└── README.md             # This file
```

## 🏗️ Architecture Layers

### 1. **App Layer** (`src/app/`)

Handles application initialization, routing, and global setup.

- `router/` — Route definitions
- `providers/` — App-wide providers (Auth, Theme, Query)
- `layouts/` — Layout shells (Public, Admin, Mobile)
- `guards/` — Auth and access control guards

**Start here:** [src/app/README.md](src/app/README.md)

### 2. **Feature Modules** (`src/features/`)

12 self-contained route groups, each a business domain:

1. **public/** — Website (11 pages)
2. **auth/** — Authentication (4 pages + 5 steps)
3. **dashboard/** — Admin dashboards (4 pages)
4. **client/** — Client management (6 pages)
5. **staff/** — Staff management (1 page)
6. **idcards/** — ID card operations (2 pages)
7. **cardprint/** — Print workflow (3 pages + 4 steps)
8. **reprint/** — Reprint workflow (1 page + 5 steps)
9. **mobile/** — Mobile app (20 pages)
10. **system/** — Errors & utilities (7 pages)

Each feature is self-contained with:

- `pages/` — Routable pages
- `components/` — Feature-specific components
- Domain subfolders (tables, forms, modals, etc.)

**Start here:** [src/features/README.md](src/features/README.md)

### 3. **Shared Components** (`src/components/`)

Reusable UI and compound components used across features.

- `ui/` — Atomic primitives (Button, Input, Card, etc.)
- `shared/` — Business components (StatCard, EmptyState, etc.)
- `navigation/` — Sidebar, Topbar, Breadcrumb
- `tables/` — Table shells and pagination
- `overlays/` — Modals, Drawers, Toasts
- `forms/` — Form fields and patterns

**Start here:** [src/components/README.md](src/components/README.md)

### 4. **Supporting Layers**

- `hooks/` — Reusable React hooks
- `services/` — API calls organized by domain
- `store/` — Global state (Zustand or Redux)
- `lib/` — Utilities, formatters, validators
- `types/` — Shared TypeScript definitions
- `styles/` — Global CSS, theme, design tokens

## 📊 Quick Stats

From the frontend audit:

| Metric            | Count |
| ----------------- | ----- |
| Django Templates  | 280   |
| Unique Pages      | 75    |
| Shared Partials   | 179   |
| Shared Components | 16    |
| Route Groups      | 12    |
| Feature Modules   | 10    |

**Audit file:** [docs/frontend-architecture-and-audit.md](docs/frontend-architecture-and-audit.md)

## 🎨 Technology Stack

- **Vite 7.3.2** — Ultra-fast build tool
- **React 19.1.0** — UI framework
- **TypeScript 5.8.3** — Type safety
- **Tailwind CSS v4.2.0** — Utility-first CSS with @tailwindcss/vite
- **shadcn/ui** — Design system components (with CVA)
- **lucide-react 0.552.0** — Icon library
- **React Router** — Client-side routing
- **React Query** — Server state management
- **Zustand** — Global state (optional, for auth, theme, etc.)
- **React Hook Form** — Form state (optional)
- **Axios** — HTTP client

**Font:** Saira Semi Condensed (400, 500, 600, 700 weights)

## 🚦 Getting Started with Implementation

### Phase 1: Foundation (1-2 days)

- [ ] Set up `src/app/router/routes.tsx` with all 12 features
- [ ] Create `src/app/providers/` (AuthProvider, ThemeProvider, QueryProvider)
- [ ] Wire providers into `main.tsx`
- [ ] Create `src/app/layouts/` (AdminLayout, PublicLayout, AuthLayout)
- [ ] Create `src/app/guards/` (ProtectedRoute, RoleGuard)

**See:** [docs/guides/how-to-set-up-authentication.md](docs/guides/how-to-set-up-authentication.md)

### Phase 2: Shared Components (1-2 days)

- [ ] Extend `src/components/ui/` with all primitives (Input, Select, Checkbox, etc.)
- [ ] Create `src/components/shared/` (StatCard, EmptyState, etc.)
- [ ] Create `src/components/navigation/` (Sidebar, Topbar)
- [ ] Create `src/components/tables/` (TablePagination, etc.)
- [ ] Create `src/components/overlays/` (Modal, Drawer, Toast)

**See:** [src/components/README.md](src/components/README.md)

### Phase 3: Core Features (3-4 days)

- [ ] **Auth** — Login, role selection, OTP (5 steps)
- [ ] **Dashboard** — 4 role-specific variants
- [ ] **Public** — Website pages

### Phase 4: Remaining Features (5+ days)

- [ ] Client management
- [ ] Staff management
- [ ] ID cards (upload, filter, download)
- [ ] Print workflow (pool → generate → finalize → download)
- [ ] Reprint workflow
- [ ] Mobile app
- [ ] System pages (errors, maintenance, etc.)

## 📖 Documentation

### For Architecture

- [Frontend Architecture & Audit](docs/frontend-architecture-and-audit.md) — Complete overview with 12 route groups, 75 pages, audit results
- [Folder Structure](docs/architecture/folder-structure.md) — Detailed folder mapping

### For Implementation

- [How to Add a Page](docs/guides/how-to-add-a-page.md)
- [How to Add a Component](docs/guides/how-to-add-a-component.md)
- [How to Add a Service](docs/guides/how-to-add-a-service.md)
- [How to Set Up Authentication](docs/guides/how-to-set-up-authentication.md)

### For Migration

- [Django Template → React Mapping](docs/migrations/template-mapping.md) — Every Django template mapped to React page

## 🔗 Import Paths

The project uses path aliases for clean imports:

```tsx
// ✅ Good
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { clientService } from '@/services';
import type { User } from '@/types';

// ❌ Avoid
import { Button } from '../../../../components/ui/button';
```

Configured in:

- `vite.config.ts` — Vite path alias
- `tsconfig.app.json` — TypeScript path alias
- `tsconfig.json` — Base config

## 🎯 Naming Conventions

- **Pages:** `PascalCase` + `Page` suffix (e.g., `ManageClientsPage.tsx`)
- **Components:** `PascalCase` (e.g., `ClientTable.tsx`)
- **Folders:** `kebab-case` or `camelCase` (e.g., `components/`, `drawers/`)
- **Services:** `camelCase` + `Service` suffix (e.g., `clientService.ts`)
- **Hooks:** `use` prefix + `PascalCase` (e.g., `useAuth.ts`)
- **Types:** `PascalCase` (e.g., `User.ts`, `CreateClientInput`)

## 🎨 Styling

- **CSS Framework:** Tailwind CSS v4 with @tailwindcss/vite plugin
- **Color System:** OKLCH palette with CSS variables
- **Component Variants:** CVA (class-variance-authority) for button/card variants
- **Global Styles:** [src/styles/globals.css](src/styles/globals.css)
- **Theme Variables:** [src/styles/theme.css](src/styles/theme.css)
- **Design Tokens:** [src/styles/tokens.css](src/styles/tokens.css)

## 🔐 Authentication

The app uses role-based access control (RBAC):

- **owner** — Full system access
- **client** — Manage own cards and staff
- **client_admin** — Client admin role
- **client_staff** — Limited staff access
- **staff** — Organization staff

**Protected routes** use `<ProtectedRoute>` guard.
**Role-specific routes** use `<RoleGuard roles={['owner', 'client']} />`.

## 📡 API Integration

Services in `src/services/` handle all API calls:

```tsx
// Example: Fetch clients
import { clientService } from '@/services';

const { data } = useQuery({
  queryKey: ['clients'],
  queryFn: () => clientService.getClients(),
});
```

All services use a shared `apiClient` with:

- Auto token injection
- Error handling
- Request/response interceptors

**See:** [src/services/README.md](src/services/README.md)

## 🚀 Deployment

### Build

```bash
npm run build
# Outputs to dist/
```

### Environment Variables

Create `.env.local`:

```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENV=development
```

### Production

```bash
npm run build
# Deploy dist/ to static host or CDN
```

## 🐛 Debugging

- **React DevTools** — https://chrome.google.com/webstore/...
- **Redux DevTools** — For state inspection (if using Redux)
- **Network Tab** — Monitor API calls in browser DevTools
- **TypeScript** — Get type errors before runtime

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [React Query](https://tanstack.com/query)

## ❓ FAQ

### Q: Where do I add a new page?

A: Create `src/features/[feature]/pages/[PageName].tsx`, then add route to `src/app/router/routes.tsx`.

See [docs/guides/how-to-add-a-page.md](docs/guides/how-to-add-a-page.md)

### Q: Where do I add a reusable component?

A: If used across 2+ features, add to `src/components/[category]/`.
If used in one feature, add to `src/features/[feature]/components/`.

See [docs/guides/how-to-add-a-component.md](docs/guides/how-to-add-a-component.md)

### Q: Where do I add API calls?

A: Add to the appropriate service in `src/services/`.

See [src/services/README.md](src/services/README.md)

### Q: How do I access user info?

A: Use `useAuth()` hook from `@/hooks/useAuth`.

### Q: How do I show a toast notification?

A: Use `useToast()` hook, or create a shared notification service.

## 🤝 Contributing

When adding new code:

1. Follow naming conventions
2. Keep components small and focused
3. Extract reusable logic into hooks/utils
4. Add TypeScript types
5. Update relevant README if changing architecture
6. Test in browser before committing

## 📝 License

Part of Adarsh ID Cards system. All rights reserved.

---

**Last Updated:** May 1, 2026
**Maintainer:** Adarsh Team
**Architecture Status:** ✅ Complete (Implementation Pending)
