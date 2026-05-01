# src/features/

Feature modules organized by domain. Each feature is self-contained and corresponds to one route group from the Django project.

## Structure

```
features/
├── public/           # Website pages (11 pages)
├── auth/             # Authentication (4 pages + 5 steps)
├── dashboard/        # Admin/Owner dashboards (4 pages)
├── client/           # Client management (6 pages)
├── staff/            # Staff management (1 page)
├── idcards/          # ID card operations (2 pages)
├── cardprint/        # Print workflow (3 pages + 4 steps)
├── reprint/          # Reprint workflow (1 page + 5 steps)
├── mobile/           # Mobile app (20 pages)
├── system/           # Errors, utilities (7 pages)
└── README.md
```

## Feature Folder Structure

Each feature follows this pattern:

```
features/[feature]/
├── pages/            # Routable pages (exported as <FeatureName>Page)
├── components/       # Feature-specific components (NOT shared)
├── [domain]/         # Domain-specific subfolders (tables, forms, etc.)
└── index.ts          # Barrel export for pages
```

## 12 Feature Groups

### 1. **public/** — Website pages (11 pages)

Landing site, product showcase, downloads, documentation

**Subfolders:**

- `pages/` — Home, About, Products, Categories, Testimonials, Privacy, Download, Offline
- `sections/` — Hero, ProductGrid, TestimonialCarousel, TrustedClients, WhyChooseUs
- `widgets/` — ProductCard, ClientLogo, TestimonialBlock
- `assets/` — Public-only images

**Files to create:**

- `pages/Home.tsx`, `pages/About.tsx`, `pages/Products.tsx`, etc.
- `sections/HeroSection.tsx`, `sections/ProductsSection.tsx`
- `components/ProductCard.tsx`, `components/ClientLogoCarousel.tsx`
- `index.ts` — Export pages only

---

### 2. **auth/** — Authentication (4 pages + 5 steps)

Login flow, role selection, OTP verification, password reset

**Subfolders:**

- `pages/` — Login, Inactive, Maintenance, SecureVault
- `steps/` — Step1Role, Step2Email, Step3Password, Step4OTP, Step5Reset
- `components/` — LoginHeader, LoginFooter, StepIndicator

**Files to create:**

- `pages/LoginPage.tsx`, `pages/InactivePage.tsx`
- `steps/Step1RoleSelect.tsx`, `steps/Step2EmailVerify.tsx`, etc.
- `components/StepIndicator.tsx`, `components/LoginHeader.tsx`
- `index.ts` — Export pages

---

### 3. **dashboard/** — Admin/Owner dashboards (4 pages)

Different dashboards for Owner, Client Admin, Client Staff, Staff roles

**Subfolders:**

- `pages/` — OwnerDashboard, ClientAdminDashboard, ClientStaffDashboard, StaffDashboard
- `sections/` — WelcomeBanner, StatsCards, RecentActivity, NotificationCenter
- `widgets/` — PrintOverviewCard, ReprintOverviewCard, StatCard, QuickActionButton
- `stats/` — StatCalculations, SideStatsPanel

**Files to create:**

- `pages/OwnerDashboard.tsx`, `pages/ClientAdminDashboard.tsx`
- `sections/StatsSection.tsx`, `sections/RecentActivitySection.tsx`
- `widgets/StatCard.tsx`, `widgets/PrintOverviewCard.tsx`
- `index.ts` — Export pages

---

### 4. **client/** — Client management (6 pages)

Manage clients, staff, groups, messages, permissions

**Subfolders:**

- `pages/` — ManageClients, ManageClientStaff, ClientDashboard, Messages, Groups, Cards
- `components/` — ClientTable, StaffTable, GroupsList
- `drawers/` — ClientDrawer, StaffDrawer, GroupMessageDrawer
- `tables/` — ClientTableRows, StaffTableRows, TableContainer

**Files to create:**

- `pages/ManageClientsPage.tsx`, `pages/ManageClientStaffPage.tsx`
- `tables/ClientTable.tsx`, `tables/StaffTable.tsx`
- `drawers/ClientDetailDrawer.tsx`, `drawers/StaffAssignDrawer.tsx`
- `index.ts` — Export pages

---

### 5. **staff/** — Staff management (1 page)

Manage organization staff, permissions, assignments

**Subfolders:**

- `pages/` — ManageStaff
- `components/` — StaffTable, StaffForm
- `drawers/` — StaffDrawer, ClientAssignmentDrawer
- `permissions/` — PermissionCheckboxes, PermissionGrid

**Files to create:**

- `pages/ManageStaffPage.tsx`
- `tables/StaffTable.tsx`, `tables/StaffTableRows.tsx`
- `drawers/StaffDetailDrawer.tsx`, `drawers/ClientAssignmentDrawer.tsx`
- `permissions/PermissionGrid.tsx`
- `index.ts` — Export pages

---

### 6. **idcards/** — ID card operations (2 pages)

Create, upload, filter, download, manage ID cards

**Subfolders:**

- `pages/` — IDCardGroup, IDCardActions
- `components/` — IDCardTable, CardDetailModal
- `filters/` — SearchFilterBar, FilterDropdown
- `tables/` — CardsTable, TableRowsOptions, Pagination
- `modals/` — UploadWizard, DownloadsModal, DeleteConfirm, ReuploadWizard
- `upload/` — FileUploadHandler, DragDropZone
- `downloads/` — ExportHandler, DownloadProgress

**Files to create:**

- `pages/IDCardGroupPage.tsx`, `pages/IDCardActionsPage.tsx`
- `tables/IDCardTable.tsx`
- `modals/UploadWizard.tsx`, `modals/DownloadsModal.tsx`
- `filters/SearchFilterBar.tsx`
- `index.ts` — Export pages

---

### 7. **cardprint/** — Print workflow (3 pages + 4 steps)

Print cards in batches, manage pool, generate, finalize

**Subfolders:**

- `pages/` — PrintCards, PrintCardsOverview, GenerateCard
- `steps/` — StepPool, StepGenerateList, StepFinalized, StepDownload
- `tables/` — PrintListTable, PrintStatusTable
- `modals/` — ConfirmPrintModal, StatusUpdateModal
- `services/` — PrintWorkflowLogic, StatusHandlers

**Files to create:**

- `pages/PrintCardsPage.tsx`, `pages/GenerateCardPage.tsx`
- `steps/StepPoolSelection.tsx`, `steps/StepGenerateList.tsx`
- `tables/PrintListTable.tsx`
- `services/printWorkflowService.ts`
- `index.ts` — Export pages

---

### 8. **reprint/** — Reprint workflow (1 page + 5 steps)

Request reprints, manage reprint pool, download finalized

**Subfolders:**

- `pages/` — ReprintCards
- `steps/` — StepRequestList, StepReprintList, StepPool, StepDownload, StepConfirmed
- `modals/` — ReprintConfirmModal, StatusModal
- `services/` — ReprintWorkflowLogic, ConfirmationHandlers

**Files to create:**

- `pages/ReprintCardsPage.tsx`
- `steps/StepRequestList.tsx`, `steps/StepPool.tsx`, `steps/StepDownload.tsx`
- `services/reprintWorkflowService.ts`
- `index.ts` — Export pages

---

### 9. **mobile/** — Mobile app (20 pages)

Mobile-specific UI for all features (card viewing, camera, search, etc.)

**Subfolders:**

- `pages/` — Home, Login, Groups, Cards, CardDetail, Search, Profile, Permissions, Settings, Notifications, WebsiteManage, ClientsList, Camera, TablePicker, StaffManage, ReprintTable, ReprintLists, NoAccess, DesktopRequired
- `components/` — CardComponent, StatsBlock, InfoCard
- `drawers/` — ProfileDrawer, NotificationDrawer, HamburgerDrawer
- `nav/` — BottomNav, Navbar, TopNav
- `lists/` — ListTable, ListFilterPanel, ListActionModals
- `actions/` — ActionsPending, ActionsApproved, ActionsPool, ActionsDownload, ActionsVerified

**Files to create:**

- `pages/MobileHomePage.tsx`, `pages/MobileLoginPage.tsx`, etc.
- `nav/BottomNavigation.tsx`, `nav/TopNavBar.tsx`
- `components/MobileCardComponent.tsx`
- `index.ts` — Export pages

---

### 10. **system/** — Errors, utilities, system (7 pages)

Error pages, maintenance, impersonate, settings, notifications, tutorials

**Subfolders:**

- `pages/` — Error404, Error500, Maintenance, Impersonate, Notifications, Settings, Tutorial
- `components/` — ErrorPageLayout, MaintenanceBanner, ImpersonateModal

**Files to create:**

- `pages/NotFoundPage.tsx`, `pages/ServerErrorPage.tsx`
- `pages/ImpersonatePage.tsx`, `pages/NotificationsPage.tsx`
- `components/ErrorPageLayout.tsx`
- `index.ts` — Export pages

---

## Import Patterns

```tsx
// Import pages from feature (via barrel export)
import { DashboardPage } from '@/features/dashboard';
import { ManageClientsPage } from '@/features/client';

// Import components within same feature
import { StatsSection } from '@/features/dashboard/sections';
import { ClientTable } from '@/features/client/tables';

// Import shared components
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/shared/stat-card';

// Import shared services
import { clientService } from '@/services';
import { useAuth } from '@/hooks/useAuth';
```

## Naming Conventions

- **Pages:** `PascalCase` + `Page` suffix (e.g., `ManageClientsPage.tsx`)
- **Components:** `PascalCase` (e.g., `ClientTable.tsx`, `StepIndicator.tsx`)
- **Services:** `camelCase` + `Service` suffix (e.g., `printWorkflowService.ts`)
- **Folders:** `kebab-case` or `camelCase` (e.g., `components/`, `drawers/`)

## When to Create a New Feature

Add a new feature folder when:

- It maps to a new Django URL group
- It has 2+ related pages
- It has feature-specific logic/services
- It needs to be independently routable

Do NOT create a feature for:

- Single one-off pages (put in `system/` or closest feature)
- Shared UI components (put in `components/`)

## Next Steps

1. Create `public/pages/` with website pages
2. Create `auth/pages/` with login flow
3. Create `auth/steps/` with step components
4. Create `dashboard/pages/` for each role variant
5. Build remaining features progressively
