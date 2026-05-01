# docs/

Documentation for architecture, implementation guides, and migration notes.

## Structure

```
docs/
├── guides/                                   # Implementation guides
│   ├── how-to-add-a-page.md
│   ├── how-to-add-a-component.md
│   ├── how-to-add-a-service.md
│   └── how-to-set-up-authentication.md
├── architecture/                             # Architecture decisions
│   ├── frontend-architecture-and-audit.md   # Audit + architecture overview
│   ├── folder-structure.md                  # Detailed folder mapping
│   └── data-flow.md                         # API + state management flow
└── migrations/                              # Django-to-React mapping
    └── template-mapping.md                  # Every Django template mapped to React page
```

## Key Documentation Files

### 1. frontend-architecture-and-audit.md

Main architecture document (already created in previous step).

Contains:

- Audit summary (75 pages, 16 components, 179 partials, 12 route groups)
- React architecture overview
- Folder structure blueprint
- Route planning
- Component split strategy
- 3-phase implementation plan

### 2. guides/how-to-add-a-page.md (To Create)

````markdown
# How to Add a New Page

## Steps

1. Determine the feature group (public, auth, dashboard, client, etc.)
2. Create the page file: `src/features/[feature]/pages/[PageName].tsx`
3. Add the route to `src/app/router/routes.tsx`
4. Export from feature's `src/features/[feature]/index.ts`
5. Link in navigation if needed

## Example: Add "Clients Page"

### 1. Create the page

```tsx
// src/features/client/pages/ManageClientsPage.tsx
import { useQuery } from '@tanstack/react-query';
import { clientService } from '@/services';
import { Button } from '@/components/ui/button';

export function ManageClientsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: () => clientService.getClients(),
  });

  return (
    <div>
      <h1>Manage Clients</h1>
      <Button>Add Client</Button>
      {/* Client list */}
    </div>
  );
}
```
````

### 2. Add route

```tsx
// src/app/router/routes.tsx
{
  path: '/dashboard',
  element: <AdminLayout />,
  children: [
    { path: 'clients', element: <ManageClientsPage /> },
  ],
}
```

### 3. Export from feature

```ts
// src/features/client/index.ts
export { ManageClientsPage } from './pages/ManageClientsPage';
```

### 4. Add to navigation

```tsx
// src/components/navigation/sidebar.tsx
<SidebarItem href="/dashboard/clients" label="Clients" />
```

````

### 3. guides/how-to-add-a-component.md (To Create)

```markdown
# How to Add a New Component

## Shared vs Feature-Specific

**Create in shared (components/[category]/) if:**
- Used across 2+ features
- Pure UI with no business logic
- Part of design system

**Create in feature (features/[feature]/components/) if:**
- Used only within one feature
- Contains business logic for that feature
- Tightly coupled to feature pages

## Steps for Shared Component

1. Determine category (ui, shared, navigation, tables, overlays, forms)
2. Create file: `src/components/[category]/[ComponentName].tsx`
3. Define props interface
4. Export from `src/components/[category]/index.ts` if it exists
5. Use across features

## Example: Add a StatCard to shared

```tsx
// src/components/shared/stat-card.tsx
interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: { direction: 'up' | 'down'; percent: number };
}

export function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && <p>{trend.percent}%</p>}
      </CardContent>
    </Card>
  );
}
````

Then use everywhere:

```tsx
import { StatCard } from '@/components/shared/stat-card';

<StatCard title="Total Cards" value={1234} trend={{ direction: 'up', percent: 5 }} />;
```

````

### 4. guides/how-to-add-a-service.md (To Create)

Explains API service pattern, async functions, error handling.

### 5. guides/how-to-set-up-authentication.md (To Create)

Explains auth flow, token storage, protected routes, role guards.

### 6. migrations/template-mapping.md (To Create)

Table mapping every Django template to its React equivalent.

---

## Creating Documentation

When creating new docs, follow this format:

```markdown
# Title

## Overview
Brief description of what this is about.

## Prerequisites
What the reader should know before reading this.

## Steps / Concepts
Main content with examples.

## Examples
Real code examples from the project.

## Common Pitfalls
What to watch out for.

## See Also
Links to related docs.
````

## Keeping Docs Updated

- Update docs whenever architecture changes
- Reference docs in code comments
- Link docs to related implementation files
- Review docs during code review
- Keep examples current with actual code

## Using This Documentation

As you build features, refer to these docs:

1. **Starting a new feature?** → Read `frontend-architecture-and-audit.md` section on your feature
2. **Adding a page?** → Read `guides/how-to-add-a-page.md`
3. **Adding a component?** → Read `guides/how-to-add-a-component.md`
4. **Need API integration?** → Read `guides/how-to-add-a-service.md`
5. **Migrating from Django?** → Check `migrations/template-mapping.md`

## Documentation Standards

- Use TypeScript in code examples (not JavaScript)
- Include imports in examples
- Show common patterns, not edge cases
- Keep examples self-contained
- Use actual paths from the project
- Link to related docs
- Update when code changes
