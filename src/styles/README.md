# src/styles/

Global styles, theme variables, and CSS setup.

## Structure

```
styles/
├── globals.css           # Global CSS reset, base styles
├── theme.css             # CSS variables, color palette
├── tokens.css            # Design tokens (spacing, typography)
└── README.md
```

## globals.css — Global Styles

```css
/* styles/globals.css */

/* Tailwind directives */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Base element styles */
html {
  scroll-behavior: smooth;
}

body {
  @apply bg-background text-foreground antialiased;
}

/* Focus rings */
*:focus-visible {
  @apply outline-none ring-2 ring-ring ring-offset-2;
}

/* Selection styles */
::selection {
  @apply bg-primary text-primary-foreground;
}

/* Scrollbar styles */
::-webkit-scrollbar {
  @apply w-2 h-2;
}

::-webkit-scrollbar-track {
  @apply bg-secondary;
}

::-webkit-scrollbar-thumb {
  @apply bg-secondary-foreground rounded-full hover:bg-foreground;
}

/* Form styles */
input,
textarea,
select {
  @apply w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground;
}

input:focus,
textarea:focus,
select:focus {
  @apply outline-none ring-2 ring-ring ring-offset-2;
}

/* Button reset */
button {
  @apply cursor-pointer;
}

button:disabled {
  @apply opacity-50 cursor-not-allowed;
}

/* Link styles */
a {
  @apply text-primary hover:underline;
}

a:focus-visible {
  @apply outline-none ring-2 ring-ring ring-offset-2 rounded;
}

/* Table styles */
table {
  @apply w-full border-collapse;
}

th {
  @apply text-left font-semibold bg-secondary text-secondary-foreground px-4 py-2 border-b border-border;
}

td {
  @apply px-4 py-2 border-b border-border;
}

/* Print styles */
@media print {
  body {
    @apply bg-white text-black;
  }

  button,
  a {
    @apply no-underline pointer-events-none;
  }
}
```

## theme.css — Color & Theme Variables

```css
/* styles/theme.css */

:root {
  /* Primary Colors */
  --primary: 45 93% 47%; /* Vibrant blue */
  --primary-foreground: 0 0% 100%; /* White text on primary */

  /* Secondary Colors */
  --secondary: 216 93% 95%; /* Light gray-blue */
  --secondary-foreground: 217 33% 17%; /* Dark text */

  /* Accent Colors */
  --accent: 142 76% 36%; /* Green */
  --accent-foreground: 0 0% 100%;

  /* Destructive Colors */
  --destructive: 0 84% 60%; /* Red */
  --destructive-foreground: 0 0% 100%;

  /* Neutral Colors */
  --background: 0 0% 100%; /* White */
  --foreground: 217 33% 17%; /* Near black */

  --muted: 216 14% 90%; /* Light gray */
  --muted-foreground: 215 13% 34%; /* Medium gray */

  --border: 216 14% 85%; /* Border gray */
  --input: 216 14% 90%; /* Input gray */
  --ring: 45 93% 47%; /* Focus ring (primary) */

  /* Success/Warning/Info */
  --success: 142 76% 36%; /* Green */
  --warning: 38 92% 50%; /* Orange */
  --info: 45 93% 47%; /* Blue */

  /* Spacing tokens */
  --space-xs: 0.25rem; /* 4px */
  --space-sm: 0.5rem; /* 8px */
  --space-md: 1rem; /* 16px */
  --space-lg: 1.5rem; /* 24px */
  --space-xl: 2rem; /* 32px */
  --space-2xl: 3rem; /* 48px */

  /* Typography tokens */
  --font-sans: 'Saira Semi Condensed', system-ui, sans-serif;
  --font-mono: 'Courier New', monospace;

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

/* Dark mode (if implementing) */
@media (prefers-color-scheme: dark) {
  :root {
    --primary: 45 93% 60%;
    --primary-foreground: 217 33% 17%;

    --secondary: 217 33% 17%;
    --secondary-foreground: 0 0% 100%;

    --background: 217 33% 17%;
    --foreground: 0 0% 100%;

    --muted: 217 14% 30%;
    --muted-foreground: 216 13% 90%;

    --border: 217 14% 35%;
    --input: 217 14% 30%;
  }
}

/* Apply to Tailwind theme */
@layer base {
  body {
    @apply font-sans;
  }

  h1 {
    @apply text-4xl font-bold tracking-tight;
  }

  h2 {
    @apply text-3xl font-bold tracking-tight;
  }

  h3 {
    @apply text-2xl font-semibold tracking-tight;
  }

  h4 {
    @apply text-xl font-semibold;
  }

  p {
    @apply text-base leading-relaxed;
  }

  small {
    @apply text-sm text-muted-foreground;
  }
}
```

## tokens.css — Design Tokens

```css
/* styles/tokens.css */

:root {
  /* Gradients */
  --gradient-brand: linear-gradient(135deg, hsl(45, 93%, 47%), hsl(45, 93%, 60%));
  --gradient-success: linear-gradient(135deg, hsl(142, 76%, 36%), hsl(142, 76%, 50%));
  --gradient-warning: linear-gradient(135deg, hsl(38, 92%, 50%), hsl(38, 92%, 60%));
  --gradient-danger: linear-gradient(135deg, hsl(0, 84%, 60%), hsl(0, 84%, 70%));

  /* Typography scales */
  --font-size-xs: 0.75rem; /* 12px */
  --font-size-sm: 0.875rem; /* 14px */
  --font-size-base: 1rem; /* 16px */
  --font-size-lg: 1.125rem; /* 18px */
  --font-size-xl: 1.25rem; /* 20px */
  --font-size-2xl: 1.5rem; /* 24px */
  --font-size-3xl: 1.875rem; /* 30px */
  --font-size-4xl: 2.25rem; /* 36px */

  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;

  /* Font weights */
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Z-index scales */
  --z-dropdown: 1000;
  --z-sticky: 100;
  --z-fixed: 500;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-tooltip: 1100;
}

/* Utility layers */
@layer components {
  .card-elevated {
    @apply bg-background rounded-lg border border-border shadow-lg;
  }

  .card-flat {
    @apply bg-secondary rounded-lg border border-border;
  }

  .text-truncate {
    @apply overflow-hidden text-ellipsis whitespace-nowrap;
  }

  .text-truncate-2 {
    @apply line-clamp-2;
  }

  .flex-center {
    @apply flex items-center justify-center;
  }

  .flex-between {
    @apply flex items-center justify-between;
  }

  .absolute-center {
    @apply absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2;
  }

  .focus-ring {
    @apply outline-none ring-2 ring-ring ring-offset-2 rounded;
  }
}

/* Print styles */
@layer utilities {
  @media print {
    .no-print {
      @apply hidden;
    }

    .print-only {
      @apply !block;
    }
  }
}
```

## Importing in Components

```tsx
// In App.tsx or main.tsx
import '@/styles/globals.css';
import '@/styles/theme.css';
import '@/styles/tokens.css';

// In components, use Tailwind classes
export function Button() {
  return (
    <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md">
      Click me
    </button>
  );
}

// Or use CSS variables directly
export function CustomComponent() {
  return (
    <div
      style={{
        background: 'var(--gradient-brand)',
        padding: 'var(--space-lg)',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      Content
    </div>
  );
}
```

## Color System

The app uses a consistent OKLCH color palette with semantic naming:

- **Primary** — Main brand color (blue)
- **Secondary** — Complementary color (light gray-blue)
- **Accent** — Highlight color (green)
- **Destructive** — Danger actions (red)
- **Success** — Confirmation (green)
- **Warning** — Caution (orange)
- **Info** — Information (blue)
- **Muted** — Disabled or secondary text

All colors have `-foreground` variants for text contrast.

## Dark Mode

To support dark mode, check `prefers-color-scheme` media query in theme.css.

To toggle dark mode dynamically:

```tsx
// In your theme provider
document.documentElement.classList.toggle('dark');
```

Then update theme.css to support `.dark` class:

```css
.dark {
  color-scheme: dark;
  /* Override CSS variables */
}
```
