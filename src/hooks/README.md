# src/hooks/

Custom React hooks for reusable logic.

## Structure

```
hooks/
├── useAuth.ts          # Auth context and login state
├── useFetch.ts         # Data fetching with error handling
├── useForm.ts          # Form state and validation
├── useTable.ts         # Table pagination and sorting
├── usePagination.ts    # Pagination logic
├── useToast.ts         # Toast notifications
├── useLocalStorage.ts  # Local storage persistence
├── useDebounce.ts      # Debounce values
├── index.ts            # Barrel export
└── README.md
```

## Common Hooks

### useAuth()

Access current user and auth state.

```tsx
const { user, isAuthenticated, logout, loading } = useAuth();
```

### useFetch(url, options?)

Fetch data with loading/error states.

```tsx
const { data, isLoading, error, refetch } = useFetch('/api/clients');
```

### useForm(initialValues, onSubmit)

Manage form state and validation.

```tsx
const { values, errors, handleChange, handleSubmit } = useForm(
  { email: '', password: '' },
  async (values) => {
    await authService.login(values);
  }
);
```

### useTable(items, pageSize?)

Paginate and sort table data.

```tsx
const { items, page, pageSize, goToPage, sort } = useTable(allItems, 10);
```

### usePagination(total, pageSize?)

Pagination controls.

```tsx
const { page, pageSize, totalPages, goToPage, canPrevious, canNext } = usePagination(total, 20);
```

### useToast()

Show toast notifications.

```tsx
const { toast } = useToast();

toast({
  title: 'Success',
  message: 'Item created successfully',
  type: 'success',
  duration: 3000,
});
```

### useLocalStorage(key, defaultValue?)

Persist state to localStorage.

```tsx
const [theme, setTheme] = useLocalStorage('theme', 'light');
```

### useDebounce(value, delay?)

Debounce value changes.

```tsx
const debouncedSearch = useDebounce(searchQuery, 500);

// Use debouncedSearch for API calls
```

## Creating New Hooks

Pattern for custom hooks:

```tsx
// hooks/useMyHook.ts
import { useState, useEffect, useCallback } from 'react';

interface UseMyHookOptions {
  enabled?: boolean;
  onSuccess?: (data: any) => void;
}

export function useMyHook(options: UseMyHookOptions = {}) {
  const { enabled = true, onSuccess } = options;
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const result = await fetchSomething();
        setData(result);
        onSuccess?.(result);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [enabled, onSuccess]);

  return { data, isLoading, error };
}
```

## Rules

- One concern per hook
- Return objects, not arrays (for clarity)
- Include TypeScript types for all props/returns
- Don't create hooks for every component (extract when reused 2+ times)
- Use React hooks internally (useState, useEffect, useContext, etc.)
- Don't call hooks in loops or conditionals
