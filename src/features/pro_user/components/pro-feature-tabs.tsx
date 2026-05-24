/**
 * ProFeatureTabs — templates-partials-profeature-tabs.html
 * Horizontal tab strip beneath the topbar on User Options pages.
 * Tabs: User Options | Super Mode | Log Deletion Guard | Data Deletion Guard
 */
import React from 'react';
import { UserCog, Gauge, Shield, Database } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ProTab =
  | 'user_options'
  | 'pro_user_super_mode'
  | 'pro_user_log_deletion_guard'
  | 'pro_user_data_deletion_guard';

export interface ProFeatureTabsProps {
  activeTab: ProTab;
  /** href for each tab (optional — falls back to '#') */
  hrefs?: Partial<Record<ProTab, string>>;
  onTabChange?: (tab: ProTab) => void;
}

// ─── Tab config ───────────────────────────────────────────────────────────────

const TABS: { key: ProTab; label: string; icon: React.ReactNode }[] = [
  { key: 'user_options',                  label: 'User Options',      icon: <UserCog  size={13} /> },
  { key: 'pro_user_super_mode',           label: 'Super Mode',        icon: <Gauge    size={13} /> },
  { key: 'pro_user_log_deletion_guard',   label: 'Log Deletion Guard',icon: <Shield   size={13} /> },
  { key: 'pro_user_data_deletion_guard',  label: 'Data Deletion Guard',icon: <Database size={13} /> },
];

// ─── ProFeatureTabs ───────────────────────────────────────────────────────────

export const ProFeatureTabs: React.FC<ProFeatureTabsProps> = ({
  activeTab,
  hrefs = {},
  onTabChange,
}) => (
  <div
    role="tablist"
    aria-label="Pro Feature Tabs"
    className="flex items-end gap-0 px-5 bg-white border-b border-gray-200 min-h-[42px]"
  >
    {TABS.map(({ key, label, icon }) => {
      const isActive = activeTab === key;
      const href     = hrefs[key] ?? '#';

      const cls = [
        'inline-flex items-center gap-[6px] px-4 h-[42px]',
        'text-[12px] font-semibold border-b-2 transition-colors whitespace-nowrap',
        isActive
          ? 'bg-gray-100 text-[#4361d8] border-[#4361d8]'
          : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300',
      ].join(' ');

      if (onTabChange) {
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(key)}
            className={cls}
          >
            {icon} {label}
          </button>
        );
      }

      return (
        <a
          key={key}
          href={href}
          role="tab"
          aria-selected={isActive}
          className={cls}
        >
          {icon} {label}
        </a>
      );
    })}
  </div>
);