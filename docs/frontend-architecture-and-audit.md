# Adarsh ID Cards Web Frontend Architecture

## 1. Purpose

This document explains how the existing Django frontend can be converted into a clean React frontend inside `Adarsh ID Cards Web/`.

It is based on the current audit of the Django template tree and asset folders in the main project. The goal is to make the new frontend easy to implement, easy to split, and easy to maintain.

## 2. Current Audit Summary

The existing frontend is not one simple website. It is a multi-surface application with several distinct user areas.

| Audit area                          | Count | What it means for React                                  |
| ----------------------------------- | ----: | -------------------------------------------------------- |
| Total HTML templates                |   280 | Full frontend surface across all surfaces                |
| Direct page templates               |    75 | Real screens/routes to convert                           |
| Shared reusable component templates |    16 | Core UI pieces to convert first                          |
| Nested partial fragments            |   179 | Feature-level pieces that should become React components |
| Major route groups                  |    12 | Natural React route domains                              |

### Direct page template breakdown

| Folder / surface          | Direct pages | Notes                                                                                  |
| ------------------------- | -----------: | -------------------------------------------------------------------------------------- |
| `mobile_app`              |           20 | Largest route group and should be isolated as its own app section                      |
| `website`                 |           11 | Public site pages plus public marketing content                                        |
| `client`                  |            6 | Client dashboard and related screens                                                   |
| `dashboard`               |            4 | Admin/owner overview screens                                                           |
| `auth`                    |            4 | Login and auth flows                                                                   |
| `pro_user`                |            4 | Protected admin-style workflows                                                        |
| `errors`                  |            3 | Error and fallback pages                                                               |
| `cardprint`               |            3 | Print workflow screens                                                                 |
| `reprintcard`             |            1 | Reprint workflow screen                                                                |
| `impersonate`             |            1 | Special session-switch screen                                                          |
| `services`                |            1 | Service utility page                                                                   |
| `staff`                   |            1 | Staff management page                                                                  |
| Utility / top-level pages |           16 | Misc pages like settings, tutorials, notifications, group settings, manage pages, etc. |

## 3. Recommended React Architecture

The React frontend should not be organized as one giant screen set. It should be split into four layers:

1. Application shell.
2. Shared UI system.
3. Feature route groups.
4. Asset and utility layer.

This gives a clear division between reusable code and screen-specific code.

### 3.1 Application Shell

The shell is the top-level structure used across the app.

Recommended shell responsibilities:

- routing
- layout selection
- auth guards
- loading states
- toast placement
- app-wide query/client setup later if needed
- theme and font bootstrapping

### 3.2 Shared UI System

This is the component library for the app.

Recommended shared UI groups:

- buttons
- badges
- cards
- tabs
- tables
- dropdowns
- dialogs and drawers
- forms and inputs
- pagination
- toast / alerts
- empty states
- avatars
- stepper / wizard blocks

### 3.3 Feature Route Groups

Each route group should be implemented as a separate React feature area.

Recommended groups:

- `public` for the website
- `auth` for login and credentials flow
- `dashboard` for owner/admin panels
- `client` for client-side dashboard areas
- `staff` for staff management
- `idcards` for group, table, card, and ID generation flows
- `cardprint` for print pipeline screens
- `reprint` for reprint workflow screens
- `mobile` for mobile app views
- `system` for errors, maintenance, impersonation, and admin utilities

### 3.4 Asset and Utility Layer

This should hold all static assets and shared helpers.

Recommended contents:

- fonts
- logos
- favicon files
- product images
- website hero images
- screenshots
- simple SVG icons that are part of the brand

## 4. Suggested React Folder Structure

This is the cleanest shape for the new frontend:

```text
Adarsh ID Cards Web/
  public/
    assets/
    fonts/
    website/
    favicon.ico
    favicon.svg
  src/
    app/
      router.tsx
      providers.tsx
      layouts/
      guards/
    components/
      ui/
      shared/
      forms/
      navigation/
      tables/
      overlays/
    features/
      auth/
      public/
      dashboard/
      client/
      staff/
      idcards/
      cardprint/
      reprint/
      mobile/
      system/
    lib/
      utils.ts
      constants.ts
      api.ts
      routes.ts
      formatters.ts
    styles/
      globals.css
      theme.css
      tokens.css
    types/
    assets/
    main.tsx
```

### 4.1 Implemented Folder Skeleton

The following folder skeleton is now created inside `src/` to guide implementation. It contains **folders only** (no code files are moved or generated).

```text
src/
  app/
    router/
    providers/
    layouts/
    guards/
  components/
    ui/
    shared/
    forms/
    navigation/
    tables/
    overlays/
  features/
    auth/
      pages/
      steps/
      components/
    public/
      pages/
      sections/
      widgets/
      assets/
    dashboard/
      pages/
      sections/
      widgets/
      stats/
    client/
      pages/
      components/
      drawers/
      tables/
    staff/
      pages/
      components/
      drawers/
      permissions/
    idcards/
      pages/
      components/
      filters/
      tables/
      modals/
      upload/
      downloads/
    cardprint/
      pages/
      steps/
      tables/
      modals/
      services/
    reprint/
      pages/
      steps/
      modals/
      services/
    mobile/
      pages/
      components/
      drawers/
      nav/
      lists/
      actions/
    system/
      pages/
      components/
  hooks/
  services/
  store/
  lib/
  types/
  styles/
  assets/
```

## 5. Route Plan

### 5.1 Public website routes

These pages should be grouped under the public site.

Likely routes:

- home
- about / why choose us
- products
- product detail
- category detail
- testimonials
- trusted clients
- our works
- privacy policy
- download app
- offline

### 5.2 Auth routes

Auth should be a standalone flow, separate from the main app shell.

Likely routes:

- login
- inactive account
- maintenance access page
- secure credential vault or protected auth utility page

### 5.3 Dashboard routes

Dashboard is the core operational shell.

Likely routes:

- owner dashboard
- client admin dashboard
- client staff dashboard
- staff dashboard
- notifications
- settings
- panel management

### 5.4 Client / staff / idcard routes

These are the highest-value business routes.

Likely routes:

- manage client
- manage client staff
- manage staff
- group setting
- idcard group
- idcard actions
- idcard list / table pages
- client dashboard pages

### 5.5 Card print and reprint routes

These should be isolated because they have their own workflow behavior.

Likely routes:

- print cards overview
- generate card
- pool step
- finalized step
- generate list step
- request list
- reprint list
- reprint confirmation
- download step

### 5.6 Mobile routes

The mobile area is large enough to justify its own route bundle or layout group.

Likely routes:

- mobile home
- login
- groups
- cards list
- card detail
- search
- profile
- permissions
- settings
- notifications
- website management
- client list
- camera
- desktop required
- no access
- list page and action subflows

## 6. Component Split Estimate

The best way to convert this frontend is to split it into common components first, then feature components.

### 6.1 Common components

These are the components that can be shared across most screens.

Estimated common components:

- button
- badge
- card
- input
- textarea
- select
- checkbox
- radio group
- form field wrapper
- dialog
- drawer
- table
- table header
- table row
- table cell
- pagination
- search box
- filter dropdown
- status tabs
- toast
- empty state
- breadcrumb
- avatar
- page header
- section header
- stat card
- loading skeletons

Estimated common component count: 25 to 30

### 6.2 Shared feature components

These are components that are reusable within related domains but not global.

Examples:

- client drawer
- staff drawer
- ID card table controls
- group action bar
- dashboard side stats
- print workflow step cards
- reprint workflow step cards
- mobile bottom nav
- mobile drawer navigation
- website hero section
- website product cards
- website testimonial block

Estimated feature component count: 35 to 50

### 6.3 Page-specific components

These are one-page-only fragments that should stay inside a single feature folder.

Examples:

- print list controls unique to one step
- verification modals with one-time logic
- special admin confirmation dialogs
- workflow-specific banners

Estimated page-specific component count: 50+

## 7. Asset Strategy

The asset copy should be organized, not random.

### Keep in `public/`

- fonts
- favicon files
- logos
- product and website images
- screenshots
- other static brand files that should be served directly

### Keep in `src/assets/`

- icons or images imported by components
- small UI illustrations
- local static files used only by React code

### Current useful asset groups copied from the Django project

- `static/assets`
- `static/website/images`
- `static/fonts`

## 8. Styling Strategy

Use one styling system only.

Recommended setup:

- Tailwind CSS v4 as the utility layer
- CSS variables for colors, radius, and font tokens
- shadcn/ui style primitives for common controls
- avoid mixing old CSS architecture with new component classes unless there is a migration reason

The current React app already has:

- Tailwind v4 wired through Vite
- shadcn-compatible aliases
- local Saira Semi Condensed font loading
- lucide-react for icons

## 9. Data Strategy

When the backend is added, the React frontend should talk to it through a clean API layer.

Recommended API split:

- `auth` APIs
- `dashboard` APIs
- `client` APIs
- `staff` APIs
- `idcards` APIs
- `cardprint` APIs
- `reprint` APIs
- `mobile` APIs
- `website` APIs

This keeps the screens thin and the network logic centralized.

## 10. Build Order

The frontend should be implemented in this order:

1. App shell and routing.
2. Shared UI primitives.
3. Public website pages.
4. Auth flow.
5. Dashboard pages.
6. Client, staff, and ID card management.
7. Print and reprint workflows.
8. Mobile app screens.
9. Polish, responsiveness, empty states, and loading states.

## 11. What To Reuse First

Start by converting these existing Django patterns into shared React components:

- topbar
- sidebar
- action bars
- tables
- pagination
- search and filter controls
- stat cards
- modal dialogs
- drawers
- toast notifications
- empty states

These are the biggest reuse wins.

## 12. Implementation Rules

Use these rules while building the React app:

- one screen folder per route group
- one shared component library
- one asset location policy
- no duplicate UI logic across pages
- no CSS files per page unless absolutely required
- prefer route-level composition over deeply nested template-style duplication
- move behavior into reusable hooks or helpers when a pattern repeats 2+ times

## 13. Practical Migration Plan

### Phase 1: Foundation

- routing
- shell layout
- auth gate
- shared UI components
- asset bootstrapping

### Phase 2: Public and auth

- website pages
- login pages
- maintenance and error pages

### Phase 3: Admin operations

- dashboard
- client
- staff
- idcards
- notifications
- settings

### Phase 4: Workflow areas

- cardprint
- reprint
- special modals
- status and confirmation flows

### Phase 5: Mobile

- mobile shell
- mobile routes
- mobile drawers and actions

### Phase 6: Cleanup

- remove duplicate components
- normalize naming
- finalize responsive behavior
- trim unused assets

## 14. Final Recommendation

The app should be treated as a multi-zone frontend, not a single website.

Best split:

- 1 shared design system
- 4 main route zones
- 25 to 30 common components
- 35 to 50 feature components
- 50+ page-specific fragments

That gives you a clean React architecture that can scale without copying the Django template structure directly.
