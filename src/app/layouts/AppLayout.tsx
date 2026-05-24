/**
 * BaseLayout — templates-base.html
 * Wraps every admin/staff page: sidebar + main column.
 * The main column = topbar slot + optional strip + page content.
 */
import React, { useState } from 'react';
import { LayoutDashboard, Users, Settings, Shield, Bell,
         ChevronRight, LogOut, Menu } from 'lucide-react';

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard',      href: '/' },
  { icon: Users,           label: 'Manage Clients', href: '/clients' },
  { icon: Users,           label: 'Manage Assistant',href: '/assistant' },
  { icon: Users,           label: 'Manage Operator', href: '/operator' },
  { icon: Shield,          label: 'Manage Panel',   href: '/panel' },
  { icon: Settings,        label: 'Settings',       href: '/settings' },
];

interface SidebarProps { open: boolean; onClose: () => void; }

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => (
  <>
    {/* Overlay (mobile) */}
    {open && (
      <div
        className="fixed inset-0 bg-black/30 z-30 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
    )}

    <aside className={[
      'fixed top-0 left-0 h-full z-40 flex flex-col',
      'bg-[#1e2a4a] text-white transition-all duration-200',
      open ? 'w-[220px]' : 'w-0 overflow-hidden lg:w-[60px]',
    ].join(' ')}>
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-[40px] border-b border-white/10 shrink-0">
        <div className="w-6 h-6 rounded bg-[#4361d8] flex items-center justify-center shrink-0">
          <Shield size={13} className="text-white" />
        </div>
        {open && (
          <span className="text-[13px] font-bold tracking-tight whitespace-nowrap">
            Adarsh ID Cards
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto overflow-x-hidden">
        {NAV.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            className="flex items-center gap-3 px-4 py-2.5 text-[12px] font-medium
              text-white/70 hover:text-white hover:bg-white/10 transition-colors
              whitespace-nowrap"
          >
            <Icon size={15} className="shrink-0" />
            {open && <span>{label}</span>}
          </a>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-3 shrink-0">
        <button className="flex items-center gap-2 text-[11px] text-white/50
          hover:text-white transition-colors w-full">
          <LogOut size={13} />
          {open && <span>Logout</span>}
        </button>
      </div>
    </aside>
  </>
);

// ─── BaseLayout ───────────────────────────────────────────────────────────────

export interface BaseLayoutProps {
  /** Slot: rendered as the sticky topbar */
  topbar: React.ReactNode;
  /** Slot: page body below the topbar */
  children: React.ReactNode;
  /** Extra class on the <main> element */
  mainClass?: string;
}

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  topbar,
  children,
  mainClass = '',
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main */}
      <main
        className={[
          'flex flex-col flex-1 min-w-0 h-full overflow-hidden',
          'transition-all duration-200',
          sidebarOpen ? 'lg:ml-[220px]' : 'lg:ml-[60px]',
          mainClass,
        ].join(' ')}
      >
        {/* Inject topbar (already rendered by page) — sidebar toggle lives inside it */}
        {React.isValidElement(topbar)
          ? React.cloneElement(topbar as React.ReactElement<any>, {
              onSidebarToggle: () => setSidebarOpen(o => !o),
              sidebarOpen,
            })
          : topbar}

        {/* Page content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};