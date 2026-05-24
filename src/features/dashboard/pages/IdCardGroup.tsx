import React, { useState } from 'react';
import { X, Home, ChevronRight, ChevronDown, Search, FileSpreadsheet, IdCard, LayoutList } from 'lucide-react';

const GrayDrop: React.FC<{ label: string }> = ({ label }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="inline-flex items-center gap-[5px] h-[28px] px-[9px]
          text-[11px] font-semibold border border-gray-300 rounded-[3px] hover:bg-gray-200
          text-gray-600 transition-colors whitespace-nowrap cursor-pointer select-none"
      >
        {label}
        <ChevronDown size={10} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
};
type Props = {
  setRoute: React.Dispatch<React.SetStateAction<any>>;
};
/** Search box */
const SearchBox: React.FC<{ placeholder?: string }> = ({ placeholder = 'Search All...' }) => {
  const [val, setVal] = useState('');
  return (
    <div className="relative flex items-center" style={{ maxWidth: 210, width: '100%' }}>
      <Search size={12} className="absolute left-[8px] text-gray-400 pointer-events-none" />
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder={placeholder}
        className="w-90 h-[28px] pl-[26px] pr-2 text-[11px] bg-white border border-gray-300
          rounded-[3px] text-gray-700 placeholder-gray-400 focus:outline-none
          focus:border-[#4361d8] focus:ring-1 focus:ring-[#4361d8]/20 transition-colors"
      />
    </div>
  );
};

/** Page-switch button in topbar */
const PageBtn: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}> = ({ icon, label, active = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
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

// ─── IDCardGroup ──────────────────────────────────────────────────────────────

const CLIENT = 'vivek kumar mishra constructions pvt. ltd. (bhopal) vk';

const TABLES = [
  { id: 1, name: 'STUDENT LIST', pending: 0, verified: 0, approved: 5,  download: 48,  pool: 2 },
  { id: 2, name: 'STAFF LIST',   pending: 0, verified: 0, approved: 0,  download: 0,   pool: 0 },
];

export const IDCardGroup: React.FC <Props> = ({ setRoute }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <header className="flex items-center h-[40px] bg-white border-b border-gray-200
        px-3 gap-2 shrink-0 sticky top-0 z-40 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">

        {/* Sidebar toggle */}
        <button
          type="button"
          onClick={() => setSidebarOpen(o => !o)}
          className="flex items-center justify-center w-6 h-6 rounded
            text-gray-500 hover:bg-gray-100 transition-colors shrink-0"
        >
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
          <span className="text-gray-500 shrink-0 truncate max-w-[260px]">{CLIENT}</span>
          <ChevronRight size={10} className="text-gray-400 shrink-0" />
          <span className="font-semibold text-gray-800 shrink-0">ID Card Group</span>
        </nav>

        {/* Page switch buttons */}
        <div className="flex items-center gap-[4px] shrink-0 ml-auto">
          <div onClick={() => setRoute('idcard_group')}>
            <PageBtn
              icon={<IdCard size={11} />}
              label="ID Card Group"
              active={true}
            />
          </div>

          <div onClick={() => setRoute('group_settings')}>
            <PageBtn
              icon={<LayoutList size={11} />}
              label="Group Setting"
              active={false}
            />
          </div>
        </div>
      </header>

      {/* ── ActionBar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-2 px-5 py-[7px]
        min-h-[42px] bg-white border-b border-gray-200">

        {/* Left */}
        <div className="flex items-center gap-[6px]">
          <GrayDrop label="All" />
          <SearchBox />
        </div>

        {/* Right */}
        <div className="flex items-center gap-[4px] ml-auto">
          {/* Create with XLSX — green */}
          <button
            type="button"
            className="inline-flex items-center gap-[5px] h-[28px] px-[10px]
              text-[11px] font-semibold rounded-[3px]
              bg-emerald-600 hover:bg-emerald-700 text-white
              transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileSpreadsheet size={11} />
            Create with XLSX
          </button>
        </div>
      </div>

      {/* ── Table placeholder ───────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 overflow-auto bg-white">
        <table className="w-full text-[11px]">
          <thead className="sticky top-0">
            <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
              {['#', 'Table Name', 'Pending', 'Verified', 'Approved', 'Download', 'Pool'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-[10px]
                  font-bold text-white uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLES.map((t, i) => (
              <tr key={t.id}
                className="border-b border-gray-100 hover:bg-indigo-50/30 transition-colors cursor-pointer">
                <td className="px-4 py-2.5 text-gray-400">{i + 1}</td>
                <td className="px-4 py-2.5 font-semibold text-gray-800">{t.name}</td>
                {[t.pending, t.verified, t.approved, t.download, t.pool].map((v, j) => (
                  <td key={j} className="px-4 py-2.5">
                    <span className={`inline-flex items-center justify-center
                      min-w-[26px] h-5 px-1.5 rounded text-[10px] font-bold
                      ${v > 0 ? 'bg-indigo-100 text-indigo-700' : 'text-gray-300'}`}>
                      {v}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};