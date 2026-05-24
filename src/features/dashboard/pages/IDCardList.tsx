import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Layers, Settings, Image as ImageIcon,
  Search, ChevronDown, X, ArrowUpDown,
} from 'lucide-react';
import { IDCardTopbar, IDCardStatus, StatusCount } from '../../idcards/components/idcard-topbar';
import { IDCardActionBar }                          from '../../idcards/components/idcard-action-bar';

// ─────────────────────────────────────────────────────────────────────────────
// STYLE CONSTANTS — change these to update the filter bar appearance
// ─────────────────────────────────────────────────────────────────────────────

/** 📷 Image Sort button (dark pill) */
const IMAGE_SORT_BTN = 'bg-gray-700 hover:bg-gray-800 text-white';

/** All dropdowns: Sort / All Classes / All Sections / All Branches etc. */
const DROPDOWN_BTN = 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50';

/** ID Card Group & Group Setting buttons on the right */
const NAV_BTN = 'bg-[#7c3aed] hover:bg-[#6d28d9] text-white';

/** Gap between items in the filter bar left section */
const FILTER_GAP = 'gap-[4px]';

/** Height of all filter bar buttons/dropdowns */
const BTN_H = 'h-[27px]';

/** Font size for all filter bar buttons */
const BTN_TEXT = 'text-[11px]';

// ─────────────────────────────────────────────────────────────────────────────
// TABLE ROW — STATUS BADGE COLORS
// Change these to update the badge in each table row
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_BADGE: Record<IDCardStatus, string> = {
  pending:  'bg-amber-100   text-amber-700',
  verified: 'bg-emerald-100 text-emerald-700',
  approved: 'bg-blue-100    text-blue-700',
  download: 'bg-slate-100   text-slate-700',
  pool:     'bg-rose-100    text-rose-700',
};

// ─────────────────────────────────────────────────────────────────────────────
// DROPDOWN OPTIONS — change labels / values here
// ─────────────────────────────────────────────────────────────────────────────

const SORT_OPTIONS    = [
  { value: 'sr-asc',    label: 'Sort: Newest' },
  { value: 'name-asc',  label: 'Name A to Z'  },
  { value: 'name-desc', label: 'Name Z to A'  },
];
const CLASS_OPTIONS   = [
  { value: '',   label: 'All Classes' },
  { value: '10', label: 'Class 10'   },
  { value: '11', label: 'Class 11'   },
  { value: '12', label: 'Class 12'   },
];
const SECTION_OPTIONS = [
  { value: '',  label: 'All Sections' },
  { value: 'A', label: 'Section A'   },
  { value: 'B', label: 'Section B'   },
];
const BRANCH_OPTIONS  = [
  { value: '',      label: 'All Branches' },
  { value: 'Main',  label: 'Main'        },
  { value: 'North', label: 'North'       },
  { value: 'South', label: 'South'       },
];
const COURSE_OPTIONS  = [
  { value: '',         label: 'All Courses' },
  { value: 'Science',  label: 'Science'    },
  { value: 'Arts',     label: 'Arts'       },
  { value: 'Commerce', label: 'Commerce'   },
];

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — replace with API calls
// ─────────────────────────────────────────────────────────────────────────────

interface IDCard {
  id: number; name: string;
  class_: string; section: string;
  branch: string; course: string;
  status: IDCardStatus; image: boolean;
}

const CARDS: IDCard[] = [
  { id:1, name:'Amit Sharma',  class_:'10', section:'A', branch:'Main',  course:'Science', status:'pending',  image:true  },
  { id:2, name:'Priya Singh',  class_:'10', section:'B', branch:'North', course:'Arts',    status:'verified', image:true  },
  { id:3, name:'Rahul Kumar',  class_:'11', section:'A', branch:'Main',  course:'Science', status:'approved', image:false },
  { id:4, name:'Sunita Verma', class_:'11', section:'B', branch:'South', course:'Commerce',status:'download', image:true  },
  { id:5, name:'Mohan Das',    class_:'10', section:'A', branch:'Main',  course:'Science', status:'pool',     image:false },
  { id:6, name:'Anita Rao',    class_:'12', section:'A', branch:'North', course:'Arts',    status:'pending',  image:true  },
  { id:7, name:'Vikram Patel', class_:'12', section:'B', branch:'South', course:'Commerce',status:'verified', image:true  },
  { id:8, name:'Neha Gupta',   class_:'10', section:'A', branch:'Main',  course:'Science', status:'approved', image:true  },
];

const STATUS_COUNTS: StatusCount = {
  pending: 101, verified: 34, approved: 0, download: 522, pool: 0,
};

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type Props = { setRoute: React.Dispatch<React.SetStateAction<any>> };

/** Which filter dropdowns appear for one status tab */
interface StatusFilterConfig {
  hasClassField?:   boolean;  // → "All Classes"
  hasSectionField?: boolean;  // → "All Sections"
  hasBranchField?:  boolean;  // → "All Branches"
  hasCourseField?:  boolean;  // → "All Courses"
}

interface IDCardListProps {
  clientName?: string;
  tableName?:  string;
  tableType?:  'STUDENT LIST' | 'STAFF LIST';
  isClient?:   boolean;

  /**
   * ── PER-STATUS FILTER DROPDOWNS ─────────────────────────────────────────
   *
   *  Configure EXACTLY which dropdowns appear for each status tab.
   *  Pending tab always shows NO dropdowns regardless of this config.
   *
   *  Screenshot mapping:
   *  ┌───────────┬──────────────────────────────────────────────────────────┐
   *  │ Status    │ Dropdowns shown                                          │
   *  ├───────────┼──────────────────────────────────────────────────────────┤
   *  │ Pending   │ none  (hardcoded — matches all screenshots)             │
   *  │ Verified  │ All Classes + All Sections  (STUDENT)                   │
   *  │ Approved  │ All Branches                (STAFF)                     │
   *  │ Download  │ All Classes + All Sections  (STUDENT) + datetime right  │
   *  │ Pool      │ All Branches                (STAFF)                     │
   *  └───────────┴──────────────────────────────────────────────────────────┘
   *
   *  Example — STUDENT for verified/download, STAFF branches for pool/approved:
   *
   *    filtersByStatus={{
   *      verified: { hasClassField: true, hasSectionField: true },
   *      approved: { hasBranchField: true },
   *      download: { hasClassField: true, hasSectionField: true },
   *      pool:     { hasBranchField: true },
   *    }}
   */
  filtersByStatus?: Partial<Record<IDCardStatus, StatusFilterConfig>>;

  // Global fallback flags (used when filtersByStatus is not provided)
  hasClassField?:   boolean;
  hasSectionField?: boolean;
  hasBranchField?:  boolean;
  hasCourseField?:  boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// FilterDrop  — compact dropdown pill used in the filter bar
// ─────────────────────────────────────────────────────────────────────────────

interface DropOption { value: string; label: string }

const FilterDrop: React.FC<{
  options:      DropOption[];
  value:        string;
  onChange:     (v: string) => void;
  minWidth?:    number;
  /** Icon shown BEFORE the label (e.g. ArrowUpDown for Sort) */
  prefixIcon?:  React.ReactNode;
}> = ({ options, value, onChange, minWidth = 110, prefixIcon }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find(o => o.value === value) ?? options[0];

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      {/* ── Toggle button ── */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{ minWidth }}
        className={`inline-flex items-center gap-[4px] ${BTN_H} px-[8px]
          ${BTN_TEXT} font-semibold rounded-[3px] transition-colors
          whitespace-nowrap cursor-pointer select-none ${DROPDOWN_BTN}`}
      >
        {/* Prefix icon — only on Sort dropdown (ArrowUpDown ↕) */}
        {prefixIcon && (
          <span className="flex items-center shrink-0">{prefixIcon}</span>
        )}
        <span>{selected?.label}</span>
        <ChevronDown size={9} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* ── Options panel ── */}
      {open && (
        <div
          style={{ minWidth }}
          className="absolute top-full left-0 mt-[2px] z-50
            bg-white border border-gray-200 rounded shadow-md py-[3px]"
        >
          {options.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className={`w-full text-left px-3 py-[5px] text-[11px]
                transition-colors whitespace-nowrap
                ${opt.value === value
                  ? 'bg-indigo-50 text-[#4361d8] font-semibold'
                  : 'text-gray-700 hover:bg-indigo-50 hover:text-[#4361d8]'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// IDCardList
// ─────────────────────────────────────────────────────────────────────────────

export const IDCardList: React.FC<IDCardListProps & Props> = ({
  setRoute,
  clientName      = 'Roshan Test School',
  tableName       = 'STUDENT LIST',
  tableType       = 'STUDENT LIST',
  isClient        = false,
  filtersByStatus,
  hasClassField   = false,
  hasSectionField = false,
  hasBranchField  = false,
  hasCourseField  = false,
}) => {

  // ── State ──────────────────────────────────────────────────────────────────
  const [currentStatus, setStatus] = useState<IDCardStatus>('pending');
  const [sortVal,    setSort]   = useState('sr-asc');
  const [classVal,   setClass]  = useState('');
  const [sectionVal, setSection]= useState('');
  const [branchVal,  setBranch] = useState('');
  const [courseVal,  setCourse] = useState('');
  const [search,     setSearch] = useState('');
  const [fromDate,   setFrom]   = useState('');
  const [toDate,     setTo]     = useState('');
  const [selected,   setSelected] = useState<Set<number>>(new Set());

  const clearFilters = () => {
    setClass(''); setSection(''); setBranch('');
    setCourse(''); setSearch(''); setFrom(''); setTo('');
  };

  const handleStatusChange = (s: IDCardStatus) => {
    setStatus(s); setSelected(new Set()); clearFilters();
  };

  // ── Active filter flags for the CURRENT status tab ────────────────────────
  //
  //  Priority:
  //   1. Pending tab → always NO dropdowns (hardcoded)
  //   2. filtersByStatus[currentStatus] → per-status config (if provided)
  //   3. Global hasXxxField props → fallback
  //
  const isPending = currentStatus === 'pending';

  const activeFilters: StatusFilterConfig = isPending
    ? {}  // Pending: NO dropdowns ever
    : (filtersByStatus?.[currentStatus] ?? {
        hasClassField,
        hasSectionField,
        hasBranchField,
        hasCourseField,
      });

  const showClass   = !!activeFilters.hasClassField;
  const showSection = !!activeFilters.hasSectionField;
  const showBranch  = !!activeFilters.hasBranchField;
  const showCourse  = !!activeFilters.hasCourseField;

  // Datetime filter: Download tab + non-client only
  const showDatetime = currentStatus === 'download' && !isClient;

  // ── Filtered records ───────────────────────────────────────────────────────
  const visible = useMemo(() => CARDS.filter(c => {
    if (c.status !== currentStatus)                                        return false;
    if (classVal   && c.class_   !== classVal)                             return false;
    if (sectionVal && c.section  !== sectionVal)                           return false;
    if (branchVal  && c.branch   !== branchVal)                            return false;
    if (courseVal  && c.course   !== courseVal)                             return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()))    return false;
    return true;
  }), [currentStatus, classVal, sectionVal, branchVal, courseVal, search]);

  const toggleSelect = (id: number) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  const hasSelection = selected.size > 0;

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ════════════════════════════════════════════════════════════════════
          1. TOPBAR  — breadcrumb + 5 status tabs
             Edit tab colors → idcard-topbar.tsx → TAB_ACTIVE_STYLE
      ════════════════════════════════════════════════════════════════════ */}
      <IDCardTopbar
        breadcrumbs={[
          { label:'Home',          href:'/',           isHome:true },
          { label:'Manage Clients',href:'/clients'                 },
          { label:clientName                                       },
          { label:'ID Card Group', href:'/idcard-group'            },
          { label:tableName,       href:'/table'                   },
          { label:`${currentStatus.charAt(0).toUpperCase()+currentStatus.slice(1)} List` },
        ]}
        currentStatus={currentStatus}
        statusCounts={STATUS_COUNTS}
        onStatusChange={handleStatusChange}
      />

      {/* ════════════════════════════════════════════════════════════════════
          2. ACTION BAR  — buttons change per status tab
             Edit buttons → idcard-action-bar.tsx
             Each status has its own section: pendingLeft / verifiedLeft / …
      ════════════════════════════════════════════════════════════════════ */}
      <IDCardActionBar
        currentStatus={currentStatus}
        isClient={isClient}
        isSuperAdmin={!isClient}
        hasSelection={hasSelection}
        perm_bulk_upload perm_reupload perm_add perm_edit
        perm_info perm_delete perm_verify perm_approve
        perm_retrieve perm_bulk_download
        perm_delete_pool={currentStatus === 'pool'}
      />

      {/* ════════════════════════════════════════════════════════════════════
          3. SEARCH FILTER BAR
          ─────────────────────────────────────────────────────────────────
          To change button colors     → edit STYLE CONSTANTS at top of file
          To change dropdown options  → edit *_OPTIONS arrays above
          To change which dropdowns
            appear per status tab     → use filtersByStatus prop (see type)

          Layout per status:
          ┌──────────┬──────────────────────────────────────────────────────┐
          │ Pending  │ [📷 Image Sort] [↕ Sort: Newest ▾] [Search...]      │
          │ Verified │ [📷 Image Sort] [↕ Sort ▾] [All Classes ▾]          │
          │          │ [All Sections ▾] [Search...]                         │
          │ Approved │ [📷 Image Sort] [↕ Sort ▾] [All Branches ▾] ...     │
          │ Download │ same as Verified + From/To/Clear on right            │
          │ Pool     │ [📷 Image Sort] [↕ Sort ▾] [All Branches ▾] ...     │
          └──────────┴──────────────────────────────────────────────────────┘
      ════════════════════════════════════════════════════════════════════ */}
      <div
        className="flex items-center justify-between bg-white border-b border-gray-200 px-5"
        style={{ minHeight: 42 }}
      >

        {/* LEFT — Image Sort + Sort + conditional dropdowns + Search */}
        <div className={`flex items-center ${FILTER_GAP} py-[7px]`}>

          {/* 📷 Image Sort — always shown | style → IMAGE_SORT_BTN */}
          <button
            type="button"
            className={`inline-flex items-center gap-[4px] ${BTN_H} px-[8px]
              ${BTN_TEXT} font-semibold rounded-[3px] transition-colors
              whitespace-nowrap shrink-0 ${IMAGE_SORT_BTN}`}
          >
            <ImageIcon size={11} />
            Image Sort
          </button>

          {/* ↕ Sort: Newest — always shown | prefixIcon = ArrowUpDown */}
          <FilterDrop
            options={SORT_OPTIONS}
            value={sortVal}
            onChange={setSort}
            minWidth={118}
            prefixIcon={<ArrowUpDown size={11} />}
          />

          {/* All Classes — show when: showClass=true (not pending) */}
          {showClass && (
            <FilterDrop
              options={CLASS_OPTIONS}
              value={classVal}
              onChange={setClass}
              minWidth={108}
            />
          )}

          {/* All Sections — show when: showSection=true (not pending) */}
          {showSection && (
            <FilterDrop
              options={SECTION_OPTIONS}
              value={sectionVal}
              onChange={setSection}
              minWidth={112}
            />
          )}

          {/* All Branches — show when: showBranch=true (not pending) */}
          {showBranch && (
            <FilterDrop
              options={BRANCH_OPTIONS}
              value={branchVal}
              onChange={setBranch}
              minWidth={115}
            />
          )}

          {/* All Courses — show when: showCourse=true (not pending) */}
          {showCourse && (
            <FilterDrop
              options={COURSE_OPTIONS}
              value={courseVal}
              onChange={setCourse}
              minWidth={112}
            />
          )}

          {/* 🔍 Search — always shown */}
          <div className="relative flex items-center shrink-0" style={{ width: 195 }}>
            <Search
              size={11}
              className="absolute left-[7px] text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search All..."
              className={`w-full ${BTN_H} pl-[24px] pr-2 ${BTN_TEXT}
                bg-white border border-gray-300 rounded-[3px] text-gray-700
                placeholder-gray-400 focus:outline-none focus:border-[#4361d8]
                focus:ring-1 focus:ring-[#4361d8]/20 transition-colors`}
            />
          </div>
        </div>

        {/* RIGHT — Datetime (Download only) + ID Card Group + Group Setting */}
        <div className="flex items-center gap-[4px] shrink-0 ml-3">

          {/* From/To datetime — Download tab + non-client only */}
          {showDatetime && (
            <div className="flex items-center gap-[4px]">
              <span className={`${BTN_TEXT} text-gray-500 font-medium whitespace-nowrap`}>
                From
              </span>
              <input
                type="datetime-local"
                value={fromDate}
                onChange={e => setFrom(e.target.value)}
                className={`${BTN_H} px-2 ${BTN_TEXT} border border-gray-300
                  rounded-[3px] text-gray-700 focus:outline-none focus:border-[#4361d8]`}
              />
              <span className={`${BTN_TEXT} text-gray-500 font-medium whitespace-nowrap`}>
                To
              </span>
              <input
                type="datetime-local"
                value={toDate}
                onChange={e => setTo(e.target.value)}
                className={`${BTN_H} px-2 ${BTN_TEXT} border border-gray-300
                  rounded-[3px] text-gray-700 focus:outline-none focus:border-[#4361d8]`}
              />
              <button
                type="button"
                onClick={() => { setFrom(''); setTo(''); }}
                className={`inline-flex items-center gap-[4px] ${BTN_H} px-[8px]
                  ${BTN_TEXT} font-semibold bg-red-500 hover:bg-red-600
                  text-white rounded-[3px] transition-colors whitespace-nowrap`}
              >
                <X size={9} /> Clear
              </button>
            </div>
          )}

          {/* ID Card Group | style → NAV_BTN */}
          <button
            type="button"
            onClick={() => setRoute('idcard_group')}
            className={`inline-flex items-center gap-[4px] ${BTN_H} px-[9px]
              ${BTN_TEXT} font-semibold rounded-[3px] transition-colors
              whitespace-nowrap shrink-0 ${NAV_BTN}`}
          >
            <Layers size={11} />
            ID Card Group
          </button>

          {/* Group Setting — hidden for client | style → NAV_BTN */}
          {!isClient && (
            <button
              type="button"
              onClick={() => setRoute('group_settings')}
              className={`inline-flex items-center gap-[4px] ${BTN_H} px-[9px]
                ${BTN_TEXT} font-semibold rounded-[3px] transition-colors
                whitespace-nowrap shrink-0 ${NAV_BTN}`}
            >
              <Settings size={11} />
              Group Setting
            </button>
          )}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          4. TABLE
             Status badge colors → STATUS_BADGE constant at top of file
             Columns shown match active filter flags (showClass etc.)
      ════════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 min-h-0 overflow-auto bg-white">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <div className="text-3xl mb-3">📋</div>
            <p className="text-[13px] font-semibold text-gray-500">No records found</p>
            <p className="text-[11px] mt-1">Try adjusting your filters or search.</p>
          </div>
        ) : (
          <table className="w-full text-[11px] min-w-[600px]">
            <thead className="sticky top-0 z-10">
              <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
                <th className="w-[36px] px-3 py-2.5 text-center">
                  <input
                    type="checkbox"
                    checked={selected.size === visible.length && visible.length > 0}
                    onChange={() =>
                      selected.size === visible.length
                        ? setSelected(new Set())
                        : setSelected(new Set(visible.map(c => c.id)))
                    }
                    className="rounded cursor-pointer w-3.5 h-3.5 accent-white"
                  />
                </th>
                <th className="w-[36px] px-3 py-2.5 text-center text-[10px] font-bold text-white uppercase">#</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Name</th>
                {/* Column headers match active filter flags */}
                {showClass   && <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Class</th>}
                {showSection && <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Section</th>}
                {showBranch  && <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Branch</th>}
                {showCourse  && <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Course</th>}
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Image</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Status</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c, i) => (
                <tr
                  key={c.id}
                  onClick={() => toggleSelect(c.id)}
                  className={`border-b border-gray-100 cursor-pointer transition-colors
                    ${selected.has(c.id) ? 'bg-indigo-50' : 'hover:bg-indigo-50/30'}`}
                >
                  <td className="px-3 py-2 text-center" onClick={e => e.stopPropagation()}>
                    <input type="checkbox" checked={selected.has(c.id)}
                      onChange={() => toggleSelect(c.id)}
                      className="rounded cursor-pointer w-3.5 h-3.5 accent-[#4361d8]" />
                  </td>
                  <td className="px-3 py-2 text-center text-gray-400 font-semibold">{i + 1}</td>
                  <td className="px-3 py-2 font-semibold text-gray-800">{c.name}</td>
                  {/* Conditional cells match conditional headers */}
                  {showClass && (
                    <td className="px-3 py-2 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-5
                        bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold">
                        {c.class_}
                      </span>
                    </td>
                  )}
                  {showSection && (
                    <td className="px-3 py-2 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-5
                        bg-slate-100 text-slate-700 rounded text-[10px] font-bold">
                        {c.section}
                      </span>
                    </td>
                  )}
                  {showBranch  && <td className="px-3 py-2 text-gray-600">{c.branch}</td>}
                  {showCourse  && <td className="px-3 py-2 text-gray-600">{c.course}</td>}
                  <td className="px-3 py-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold
                      ${c.image ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                      {c.image ? '✓ Yes' : '✗ No'}
                    </span>
                  </td>
                  {/* Status badge — color from STATUS_BADGE constant at top */}
                  <td className="px-3 py-2">
                    <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase ${STATUS_BADGE[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-3 py-2" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      <button title="View"
                        className="flex items-center justify-center w-6 h-6 rounded
                          bg-gray-100 hover:bg-[#4361d8] text-gray-500 hover:text-white transition-colors">
                        👁
                      </button>
                      {(currentStatus === 'pending' || currentStatus === 'verified') && (
                        <button title="Edit"
                          className="flex items-center justify-center w-6 h-6 rounded
                            bg-gray-100 hover:bg-amber-500 text-gray-500 hover:text-white transition-colors">
                          ✏
                        </button>
                      )}
                      {currentStatus === 'pending' && (
                        <button title="Delete"
                          className="flex items-center justify-center w-6 h-6 rounded
                            bg-gray-100 hover:bg-red-500 text-gray-500 hover:text-white transition-colors">
                          🗑
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};