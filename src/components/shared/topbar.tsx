/**
 * Topbar — Base Component 1 of 3
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders the top navigation bar present on every page.
 *
 * Shell:   [SidebarToggle]  [Breadcrumb …]  …padding…  [navRight slot]
 *
 * Usage:
 *   <Topbar
 *     breadcrumbs={[
 *       { label: 'Home', href: '/', isHome: true },
 *       { label: 'Manage Clients' },
 *     ]}
 *     navRight={<GlobalSearchBtn />}
 *   />
 *
 * The `navRight` slot is fully flexible — pass search buttons, notification
 * bells, action tab strips, page-switch buttons, etc.
 */

import React from 'react';
import { Home, ChevronRight, Menu, X } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  /** Display text */
  label: string;
  /** If provided, item renders as <a>. Last item is always plain text. */
  href?: string;
  /**
   * When true the house icon is shown before the label.
   * Typically only the first item (Home) needs this.
   */
  isHome?: boolean;
}

export interface TopbarProps {
  /** Array of breadcrumb items — left to right, last is "active" */
  breadcrumbs: BreadcrumbItem[];
  /**
   * Content rendered on the right side of the topbar.
   * Examples: <GlobalSearchBtn />, <NotificationBell />, <ActionTabs />, <PageSwitchBtns />
   */
  navRight?: React.ReactNode;
  /** Called when the sidebar toggle button is clicked */
  onSidebarToggle?: () => void;
  /**
   * Controls which icon the toggle shows:
   *  true  → X  (sidebar is open — click to close)
   *  false → ☰  (sidebar is closed — click to open)
   */
  sidebarOpen?: boolean;
  /** Additional class names for the <header> */
  className?: string;
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

export const Topbar: React.FC<TopbarProps> = ({
  breadcrumbs,
  navRight,
  onSidebarToggle,
  sidebarOpen = true,
  className = '',
}) => {
  return (
    <header
      className={[
        'flex items-center h-[40px] bg-white border-b border-gray-200',
        'px-3 gap-2 shrink-0 sticky top-0 z-40',
        'shadow-[0_1px_4px_rgba(0,0,0,0.05)]',
        className,
      ].join(' ')}
    >
      {/* ── Sidebar Toggle ──────────────────────────────────────────── */}
      <button
        type="button"
        onClick={onSidebarToggle}
        aria-label="Toggle sidebar"
        className="flex items-center justify-center w-6 h-6 rounded
          text-gray-500 hover:bg-gray-100 transition-colors shrink-0"
      >
        {sidebarOpen
          ? <X size={13} strokeWidth={2.5} />
          : <Menu size={13} strokeWidth={2.5} />}
      </button>

      {/* ── Breadcrumb ──────────────────────────────────────────────── */}
      <nav
        className="flex items-center gap-[4px] min-w-0 flex-1 overflow-hidden"
        aria-label="Breadcrumb"
      >
        {breadcrumbs.map((item, idx) => {
          const isLast  = idx === breadcrumbs.length - 1;

          /* separator */
          const sep = idx > 0 ? (
            <ChevronRight
              key={`sep-${idx}`}
              size={10}
              className="text-gray-400 shrink-0"
              aria-hidden="true"
            />
          ) : null;

          /* label with optional home icon */
          const inner = (
            <>
              {item.isHome && (
                <Home
                  size={11}
                  className="shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{item.label}</span>
            </>
          );

          /* last item → plain span (active / truncatable) */
          if (isLast) {
            return (
              <React.Fragment key={idx}>
                {sep}
                <span
                  className="flex items-center gap-[4px] text-[11px]
                    font-semibold text-gray-800 truncate"
                >
                  {inner}
                </span>
              </React.Fragment>
            );
          }

          /* non-last with href → link */
          if (item.href) {
            return (
              <React.Fragment key={idx}>
                {sep}
                <a
                  href={item.href}
                  className="flex items-center gap-[4px] text-[11px]
                    text-gray-500 hover:text-[#4361d8] transition-colors
                    shrink-0 whitespace-nowrap"
                >
                  {inner}
                </a>
              </React.Fragment>
            );
          }

          /* non-last without href → muted span */
          return (
            <React.Fragment key={idx}>
              {sep}
              <span
                className="flex items-center gap-[4px] text-[11px]
                  text-gray-500 shrink-0 whitespace-nowrap"
              >
                {inner}
              </span>
            </React.Fragment>
          );
        })}
      </nav>

      {/* ── Nav Right Slot ──────────────────────────────────────────── */}
      {navRight && (
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {navRight}
        </div>
      )}
    </header>
  );
};