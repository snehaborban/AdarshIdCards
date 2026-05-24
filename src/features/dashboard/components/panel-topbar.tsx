/**
 * PanelTopbar — templates-partials-panel-topbar.html
 * Used on Manage Panel pages. navRight = GlobalSearchBtn only (no bell).
 */
import React from 'react';
import { Topbar, TopbarProps } from '../../../components/shared/topbar';
import { GlobalSearchBtn } from './dashboard-topbar';

type PanelTopbarProps = Omit<TopbarProps, 'navRight'> & {
  /** Overrides the last breadcrumb label. Default "Manage Panel" */
  pageLabel?: string;
};

export const PanelTopbar: React.FC<PanelTopbarProps> = ({
  breadcrumbs,
  pageLabel = 'Manage Panel',
  ...rest
}) => {
  const crumbs = breadcrumbs ?? [
    { label: 'Home', href: '/', isHome: true },
    { label: pageLabel },
  ];

  return (
    <Topbar
      {...rest}
      breadcrumbs={crumbs}
      navRight={<GlobalSearchBtn />}
    />
  );
};