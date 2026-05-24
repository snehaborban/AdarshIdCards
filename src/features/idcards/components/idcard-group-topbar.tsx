/**
 * IDCardGroupTopbar — templates-partials-idcard-group-topbar.html
 * Topbar for the ID Card Group list page.
 * navRight = NotificationBell + [ID Card Group (active)] [Group Setting]
 */
import React from 'react';
import { IdCard, TableProperties } from 'lucide-react';
import { Topbar, BreadcrumbItem } from '../../../components/shared/topbar';
import { NotificationBell } from '../../dashboard/components/dashboard-topbar';

// ─── Types ────────────────────────────────────────────────────────────────────

export type IDCardGroupTopbarPage = 'idcard_group' | 'group_setting';

export interface IDCardGroupTopbarProps {
  /** Role-aware breadcrumb items */
  breadcrumbs: BreadcrumbItem[];
  /** Which page-switch button is active */
  activePage?: IDCardGroupTopbarPage;
  /** href for ID Card Group link */
  idCardGroupHref?: string;
  /** href for Group Setting link */
  groupSettingHref?: string;
  /** Show Group Setting button (permission-gated) */
  showGroupSetting?: boolean;
  onSidebarToggle?: () => void;
  sidebarOpen?: boolean;
}

// ─── IDCardGroupTopbar ────────────────────────────────────────────────────────

export const IDCardGroupTopbar: React.FC<IDCardGroupTopbarProps> = ({
  breadcrumbs,
  activePage = 'idcard_group',
  idCardGroupHref = '#',
  groupSettingHref = '#',
  showGroupSetting = true,
  ...rest
}) => {
  const pageSwitchBtn = (
    label: string,
    href: string,
    icon: React.ReactNode,
    page: IDCardGroupTopbarPage,
  ) => {
    const isActive = activePage === page;
    return (
      <a
        href={href}
      className={[
        'inline-flex items-center gap-[5px] h-[28px] px-[9px]',
        'text-[11px] font-semibold rounded transition-colors whitespace-nowrap border',
        isActive
          ? '!bg-[#9333ea] !text-white !border-[#7e22ce]' // THE PURPLE FIX
          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
      ].join(' ')}
    >
      {icon}
      {label}
      </a>
    );
  };

  return (
    <Topbar
      {...rest}
      breadcrumbs={breadcrumbs}
      navRight={
        <>
          <NotificationBell />
          <div className="flex items-center gap-[3px]">
            {pageSwitchBtn('ID Card Group', idCardGroupHref, <IdCard size={11} />, 'idcard_group')}
            {showGroupSetting &&
              pageSwitchBtn('Group Setting', groupSettingHref, <TableProperties size={11} />, 'group_setting')}
          </div>
        </>
      }
    />
  );
};