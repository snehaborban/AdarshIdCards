/**
 * GroupSettings — screenshot 1000255516.jpg
 *
 * ┌─ Topbar ───────────────────────────────────────────────────────────────────┐
 * │ X  ⌂ Home > Manage Clients > vivek kumar... vkmcpl > Group Settings        │
 * │                     [🪪 ID Card Group — DARK GRAY] [⊞ Group Setting — BLUE]│
 * └────────────────────────────────────────────────────────────────────────────┘
 * ┌─ ActionBar ────────────────────────────────────────────────────────────────┐
 * │ [All ▾]  [🔍 Search All...]                                                │
 * │ [+ Add — BLUE] [Edit] [View] [Delete] [Active] [Create with XLSX — GREEN] [Download Fields]│
 * └────────────────────────────────────────────────────────────────────────────┘
 */

import React, { useState } from 'react';
import {
  X, Home, ChevronRight, ChevronDown, Search,
  Plus, Pen, Eye, Trash2, Check,
  FileSpreadsheet, FileText, IdCard, LayoutList,
} from 'lucide-react';

// ─── Atoms ────────────────────────────────────────────────────────────────────
type Props = {
  setRoute: React.Dispatch<React.SetStateAction<any>>;
};
const GrayDrop: React.FC<{ label: string }> = ({ label }) => {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen(o => !o)}
      className="inline-flex items-center gap-[5px] h-[28px] px-[9px]
        text-[11px] font-semibold rounded-[3px] border border-gray-300 hover:bg-gray-200
        text-gray-600 transition-colors whitespace-nowrap cursor-pointer select-none"
    >
      {label}
      <ChevronDown size={10} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
  );
};

const SearchBox: React.FC = () => {
  const [val, setVal] = useState('');
  return (
    <div className="relative flex items-center" style={{ maxWidth: 210, width: '100%' }}>
      <Search size={12} className="absolute left-[8px] text-gray-400 pointer-events-none" />
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder="Search All..."
        className="w-90 h-[28px] pl-[26px] pr-2 text-[11px] bg-white border border-gray-300
          rounded-[3px] text-gray-700 placeholder-gray-400 focus:outline-none
          focus:border-[#4361d8] focus:ring-1 focus:ring-[#4361d8]/20 transition-colors"
      />
    </div>
  );
};

/** Action button — blue / gray pill / green */
const Btn: React.FC<{
  variant?: 'blue' | 'gray' | 'green';
  icon?: React.ReactNode;
  label: string;
  disabled?: boolean;
}> = ({ variant = 'gray', icon, label, disabled = false }) => {
  const cls = {
    blue:  'bg-[#4361d8] hover:bg-[#3451c7] text-white',
    gray:  disabled
             ? 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-70'
             : 'bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer',
    green: 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer',
  }[variant];

  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex items-center gap-[5px] h-[28px] px-[9px]
        text-[11px] font-semibold rounded-[3px] transition-colors
        whitespace-nowrap select-none ${cls}`}
    >
      {icon && <span className="flex items-center shrink-0 leading-none">{icon}</span>}
      {label}
    </button>
  );
};

/** Page-switch button */
const PageBtn: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}> = ({ icon, label, active = false }) => (
  <button
    type="button"
    className={[
      'inline-flex items-center gap-[6px] h-[28px] px-[10px]',
      'text-[11px] font-semibold rounded-[3px] transition-colors whitespace-nowrap',
      active
        ? 'bg-[#4361d8] hover:bg-[#3451c7] text-white'
        : 'bg-[#5d6778] hover:bg-[#4e5868] text-white',
    ].join(' ')}
  >
    {icon}
    {label}
  </button>
);

// ─── GroupSettings ─────────────────────────────────────────────────────────────

const CLIENT = 'vivek kumar mishra constructions pvt. ltd. (bhopal) vkmcpl';

const ROWS = [
  { id:1, name:'STUDENT LIST', fields:12, status:'active'   },
  { id:2, name:'STAFF LIST',   fields:8,  status:'active'   },
  { id:3, name:'GUEST LIST',   fields:6,  status:'inactive' },
];

export const GroupSettings: React.FC <Props> = ({ setRoute })  => {
  const [selected, setSelected] = useState<number | null>(null);
  const has = selected !== null;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <header className="flex items-center h-[40px] bg-white border-b border-gray-200
        px-3 gap-2 shrink-0 sticky top-0 z-40 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">

        <button type="button"
          className="flex items-center justify-center w-6 h-6 rounded
            text-gray-500 hover:bg-gray-100 transition-colors shrink-0">
          <X size={13} strokeWidth={2.5} />
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-[4px] min-w-0 flex-1 overflow-hidden text-[11px]">
          <a href="#" className="flex items-center gap-[4px] text-gray-500 hover:text-[#4361d8] shrink-0">
            <Home size={11} /> Home
          </a>
          <ChevronRight size={10} className="text-gray-400 shrink-0" />
          <a href="#" className="text-gray-500 hover:text-[#4361d8] shrink-0">Manage Clients</a>
          <ChevronRight size={10} className="text-gray-400 shrink-0" />
          <span className="text-gray-500 shrink-0 truncate max-w-[240px]">{CLIENT}</span>
          <ChevronRight size={10} className="text-gray-400 shrink-0" />
          <span className="font-semibold text-gray-800 shrink-0">Group Settings</span>
        </nav>

        {/* Page switch: ID Card Group (dark gray) | Group Setting (blue active) */}
        <div className="flex items-center gap-[4px] shrink-0 ml-auto">
          <div onClick={() => setRoute('idcard_group')}>
            <PageBtn
              icon={<IdCard size={11}/>}
              label="ID Card Group"
              active={false}
            />
          </div>
          <PageBtn icon={<LayoutList size={11}/>} label="Group Setting" active={true}  />
        </div>
      </header>

      {/* ── ActionBar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-2 px-5 py-[7px]
        min-h-[42px] bg-white border-b border-gray-200">

        {/* Left: All ▾ + Search */}
        <div className="flex items-center gap-[6px]">
          <GrayDrop label="All" />
          <SearchBox />
        </div>

        {/* Right: Add | Edit | View | Delete | Active | Create with XLSX | Download Fields */}
        <div className="flex items-center gap-[3px] ml-auto">
          <Btn variant="blue"  icon={<Plus  size={10} strokeWidth={2.5}/>} label="Add"    />
          <Btn variant="gray"  icon={<Pen   size={10}/>}                   label="Edit"   />
          <Btn variant="gray"  icon={<Eye   size={10}/>}                   label="View"   />
          <Btn variant="gray"  icon={<Trash2 size={10}/>}                  label="Delete" />
          <Btn variant="gray"  icon={<Check  size={10}/>}                  label="Active" />
          <Btn variant="green" icon={<FileSpreadsheet size={10}/>}         label="Create with XLSX"       />
          <Btn variant="gray"  icon={<FileText size={10}/>}                label="Download Fields" />
        </div>
      </div>
    </div>
  );
};