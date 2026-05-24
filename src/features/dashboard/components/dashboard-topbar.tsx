/**
 * DashboardTopbar — templates-partial-dashboard-topbar.html
 * Topbar variant used on all dashboard pages.
 * navRight = GlobalSearchBtn + NotificationBell
 */
import React from 'react';
import { Search, Bell } from 'lucide-react';
import { Topbar, TopbarProps } from '../../../components/shared/topbar';

// ─── Global Search Button ─────────────────────────────────────────────────────

export const GlobalSearchBtn: React.FC = () => (
  <button
    type="button"
    className="inline-flex items-center gap-2 h-[28px] px-3 text-[11px]
      bg-white border border-gray-200 rounded text-gray-400
      hover:border-gray-300 hover:text-gray-500 transition-colors"
    aria-label="Search ID cards"
  >
    <Search size={11} aria-hidden="true" />
    <span>Search ID cards...</span>
    <kbd className="ml-1 px-[5px] py-[2px] text-[9px] font-mono
      bg-gray-100 border border-gray-300 rounded text-gray-500">
      Ctrl+K
    </kbd>
  </button>
);

// ─── Notification Bell ────────────────────────────────────────────────────────

export const NotificationBell: React.FC<{ count?: number }> = ({ count = 0 }) => (
  <button
    type="button"
    className="relative flex items-center justify-center w-7 h-7
      rounded text-gray-500 hover:bg-gray-100 transition-colors"
    aria-label={`Notifications${count > 0 ? ` (${count})` : ''}`}
  >
    <Bell size={14} />
    {count > 0 && (
      <span className="absolute top-[3px] right-[3px] w-[7px] h-[7px]
        bg-red-500 rounded-full border border-white" />
    )}
  </button>
);

// ─── DashboardTopbar ─────────────────────────────────────────────────────────

type DashboardTopbarProps = Omit<TopbarProps, 'navRight'> & {
  notificationCount?: number;
};

export const DashboardTopbar: React.FC<DashboardTopbarProps> = ({
  breadcrumbs,
  notificationCount = 0,
  ...rest
}) => (
  <Topbar
    {...rest}
    breadcrumbs={breadcrumbs}
    navRight={
      <>
        <GlobalSearchBtn />
        <NotificationBell count={notificationCount} />
      </>
    }
  />
);