# src/store/

Global state management (if using Redux/Zustand).

## When to Use Store

Use global state for:

- User authentication state
- Theme/UI preferences
- Global notifications/toasts
- Feature flags

Don't use for:

- Page-specific data (use React Query)
- Form data (use React Hook Form)
- Component local state (use useState)

## Zustand Pattern (Recommended)

```tsx
// store/authStore.ts
import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  role: 'owner' | 'client' | 'staff';
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: true }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));
```

Usage in components:

```tsx
import { useAuthStore } from '@/store/authStore';

export function UserMenu() {
  const { user, logout } = useAuthStore();

  return (
    <div>
      <span>{user?.name}</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

## Redux Pattern (If Needed)

```tsx
// store/slices/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  /* ... */
}

interface AuthState {
  user: User | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
```

## Structure (if using Redux)

```
store/
├── slices/
│   ├── authSlice.ts
│   ├── uiSlice.ts
│   └── notificationSlice.ts
├── store.ts              # Redux store configuration
└── index.ts              # Barrel exports
```

## Recommendation

For this app, start with:

- **Zustand** for simple global state (auth, theme, notifications)
- **React Query** for server state (clients, cards, etc.)
- **Context** for medium-scoped state (feature-level)

Add Redux only if state complexity grows significantly.
