/**
 * IDCardTopbar — templates-partials-idcard-topbar.html
 * Topbar for all ID-card status list pages (Pending/Verified/Approved/Download/Pool).
 * navRight = NotificationBell + status action-tab strip with counts.
 */
import React from 'react';
import { Topbar, BreadcrumbItem } from '../../../components/shared/topbar';
import { NotificationBell } from '../../dashboard/components/dashboard-topbar';

// ─── Types ────────────────────────────────────────────────────────────────────

export type IDCardStatus = 'pending'|'verified'|'approved'|'download'|'pool';

export interface StatusCount {
  pending:  number;
  verified: number;
  approved: number;
  download: number;
  pool:     number;
}

export interface IDCardTopbarProps {
  breadcrumbs: BreadcrumbItem[];
  currentStatus?: IDCardStatus;
  statusCounts?: StatusCount;
  /** Called when user clicks a status tab */
  onStatusChange?: (status: IDCardStatus) => void;
  /** href builder — if provided, tabs render as <a> links */
  getStatusHref?: (status: IDCardStatus) => string;
  onSidebarToggle?: () => void;
  sidebarOpen?: boolean;
}

// ─── Tab config ───────────────────────────────────────────────────────────────

const TABS: { key: IDCardStatus; label: string; activeClass: string; textCls: string }[] = [
 { key:'pending',  label:'Pending List',  activeClass:'bg-amber-500 border-amber-600' ,textCls:'text-white' },
  { key:'verified', label:'Verified List', activeClass:'bg-emerald-200 border-emerald-300', textCls:'text-emerald-800' },
  { key:'approved', label:'Approved List', activeClass:'bg-blue-300 border-blue-400',textCls:'text-blue-800' },
  { key:'download', label:'Download List', activeClass:'bg-slate-300 border-slate-400',textCls:'text-slate-600' },
  { key:'pool',     label:'Pool List',     activeClass:'bg-rose-300 border-rose-400' ,textCls:'text-rose-600' },
];

// ─── IDCardTopbar ─────────────────────────────────────────────────────────────

export const IDCardTopbar: React.FC<IDCardTopbarProps> = ({
  breadcrumbs,
  currentStatus = 'pending',
  statusCounts = { pending: 0, verified: 0, approved: 0, download: 0, pool: 0 },
  onStatusChange,
  getStatusHref,
  ...rest
}) => {
  const tabStrip = (
    <div className="flex items-center gap-[2px] flex-wrap">
      {TABS.map(({ key, label, activeClass, textCls }) => {
        const isActive  = currentStatus === key;
        const count     = statusCounts[key];
        const sharedCls = [
          'inline-flex items-center gap-[5px] h-[28px] px-[8px]',
          'text-[11px] font-semibold rounded transition-colors whitespace-nowrap border',
          isActive
            ? `${activeClass} ${textCls}`
            : `${activeClass} ${textCls} opacity-70 hover:opacity-100`,
        ].join(' ');

        const inner = (
          <>
            <span>{label}</span>
            <span className={[
              'inline-flex items-center justify-center min-w-[18px] h-[16px] px-1',
              'rounded text-[9px] font-bold',
              isActive ? 'bg-white/25 text-white' : 'bg-gray-200 text-gray-600',
            ].join(' ')}>
              {count}
            </span>
          </>
        );

        if (getStatusHref) {
          return (
            <a key={key} href={getStatusHref(key)} className={sharedCls}>
              {inner}
            </a>
          );
        }

        return (
          <button
            key={key}
            type="button"
            onClick={() => onStatusChange?.(key)}
            className={sharedCls}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );

  return (
    <Topbar
      {...rest}
      breadcrumbs={breadcrumbs}
      navRight={
        <>
          <NotificationBell />
          {tabStrip}
        </>
      }
    />
  );
};