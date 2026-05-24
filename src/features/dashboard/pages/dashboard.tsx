/**
 * Dashboard — screenshot 1000255518.jpg
 *
 * ┌─ Topbar ───────────────────────────────────────────────────────────────────┐
 * │ X  ⌂ Dashboard                              🔍 Search ID cards…  Ctrl+K  👤│
 * └────────────────────────────────────────────────────────────────────────────┘
 * No ActionBar — just the topbar then content below.
 *
 * Notes:
 * - Breadcrumb = single item only: house icon + "Dashboard" (no "Home >" link)
 * - Right: GlobalSearchBtn + Ctrl+K badge + user avatar icon with notification dot
 */

import React, { useState } from 'react';
import { X, Home, Search } from 'lucide-react';

// ─── Global Search Button ─────────────────────────────────────────────────────

const GlobalSearchBtn: React.FC = () => (
  <button
    type="button"
    className="inline-flex items-center gap-2 h-[28px] px-3 text-[11px]
      bg-white border border-gray-200 rounded text-gray-400
      hover:border-gray-300 hover:text-gray-500 transition-colors"
  >
    <Search size={11} />
    <span>Search ID cards...</span>
    <kbd className="ml-1 px-[5px] py-[2px] text-[9px] font-mono
      bg-gray-100 border border-gray-300 rounded text-gray-500">
      Ctrl+K
    </kbd>
  </button>
);

// ─── User Avatar Icon (notification bell style from screenshot) ───────────────

const UserIcon: React.FC = () => (
  <div className="relative flex items-center justify-center w-7 h-7 cursor-pointer">
    {/* Person silhouette SVG — matches the icon in the screenshot */}
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 text-[#4361d8]"
      fill="currentColor"
    >
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
    </svg>
    {/* Notification dot */}
    <span className="absolute top-[2px] right-[2px] w-[7px] h-[7px]
      bg-red-500 rounded-full border border-white" />
  </div>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  color:  string;
  icon:   React.ReactNode;
  value:  number;
  label:  string;
}

const StatCard: React.FC<StatCardProps> = ({ color, icon, value, label }) => (
  <div className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 px-4 py-3 flex-1 min-w-0">
    <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${color}`}>
      {icon}
    </div>
    <div>
      <div className="text-[18px] font-bold text-gray-800 leading-tight">{value.toLocaleString()}</div>
      <div className="text-[11px] text-gray-500">{label}</div>
    </div>
  </div>
);

// ─── Dashboard ────────────────────────────────────────────────────────────────

export const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <header
        className="flex items-center h-[40px] bg-white border-b border-gray-200
          px-3 gap-2 shrink-0 sticky top-0 z-40
          shadow-[0_1px_4px_rgba(0,0,0,0.05)]"
      >
        {/* Sidebar toggle */}
        <button
          type="button"
          onClick={() => setSidebarOpen(o => !o)}
          className="flex items-center justify-center w-6 h-6 rounded
            text-gray-500 hover:bg-gray-100 transition-colors shrink-0"
          aria-label="Toggle sidebar"
        >
          <X size={13} strokeWidth={2.5} />
        </button>

        {/* Breadcrumb — single item: ⌂ Dashboard */}
        <nav className="flex items-center gap-[5px] min-w-0 flex-1">
          <span className="flex items-center gap-[5px] text-[11px] font-semibold text-gray-800">
            <Home size={13} className="text-gray-700" />
            Dashboard
          </span>
        </nav>

        {/* Right: Search + Ctrl+K + User icon */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <GlobalSearchBtn />
          <UserIcon />
        </div>
      </header>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto bg-gray-50 p-5">

        {/* Stats Row */}
        <div className="flex items-center gap-3 flex-wrap mb-4">
          <StatCard
            color="bg-amber-500"
            icon={<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
            value={1240}
            label="Pending Cards"
          />
          <StatCard
            color="bg-emerald-600"
            icon={<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
            value={3872}
            label="Verified Cards"
          />
          <StatCard
            color="bg-[#4361d8]"
            icon={<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/></svg>}
            value={2104}
            label="Approved Cards"
          />
          <StatCard
            color="bg-slate-600"
            icon={<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>}
            value={9543}
            label="Downloaded Cards"
          />
          <StatCard
            color="bg-purple-600"
            icon={<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>}
            value={14759}
            label="Total ID Cards"
          />
        </div>

        {/* Placeholder content area */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-400">
          <div className="text-3xl mb-2">📊</div>
          <p className="text-[12px] font-semibold text-gray-600">Dashboard Content</p>
          <p className="text-[11px] mt-1">Charts, recent activity, and quick actions appear here.</p>
        </div>
      </div>
    </div>
  );
};