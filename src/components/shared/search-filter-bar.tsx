/**
 
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders the search + filter row that appears below the ActionBar on
 * ID-card list pages (Pending / Verified / Approved / Download / Pool).
 *
 * Shell:
 *   LEFT:  [Image Sort] [Sort▾] [Class▾] [Section▾] [Course▾] [Branch▾] [✕] [Search…]
 *   RIGHT: [From datetime] [To datetime] [✕ Clear]  |  [ID Card Group] [Group Setting]

 *
 * Usage — Verified list (student, has class + section):
 *   <SearchFilterBar
 *     filters={[classFilter, sectionFilter]}
 *     navLinks={[idCardGroupLink, groupSettingLink]}
 *   />
 *
 * Usage — Download list admin (has datetime range):
 *   <SearchFilterBar
 *     showDateTimeFilter
 *     filters={[branchFilter]}
 *     navLinks={[idCardGroupLink, groupSettingLink]}
 *   />
 */

import React from 'react';
import { Image, X, Layers, Settings,ArrowUpDown } from 'lucide-react';
import { FilterDropdown, FilterOption } from '../ui/dropdown-menu';
import { SearchBox } from '../ui/input';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FilterConfig {
  id: string;
  /** Shown as the "All X" default label */
  label: React.ReactNode;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

export interface NavLinkConfig {
  label: React.ReactNode;
  /** Renders as <a> when provided, else <button> */
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  /** When true the link gets the primary blue style (active page) */
  active?: boolean;
}

export interface SearchFilterBarProps {
  // ── Left: Image Sort ──────────────────────────────────────────────────────
  /** Show the "Image Sort" button (default true) */
  showImageSort?: boolean;
  onImageSort?: () => void;

  // ── Left: Sort dropdown ───────────────────────────────────────────────────
  /** Show the sort dropdown (default true) */
  showSortDropdown?: boolean;
  sortOptions?: FilterOption[];
  sortValue?: string;
  onSortChange?: (value: string) => void;

  // ── Left: Dynamic filter dropdowns (class / section / course / branch) ────
  /** Each config renders one FilterDropdown */
  filters?: FilterConfig[];

  // ── Left: Clear all ───────────────────────────────────────────────────────
  /** When provided, the clear (✕) button appears and calls this on click */
  onClearFilters?: () => void;

  // ── Left: Search ──────────────────────────────────────────────────────────
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;

  // ── Right: DateTime range (Download list — admin only) ────────────────────
  /** Show the From/To datetime inputs */
  showDateTimeFilter?: boolean;
  fromDate?: string;
  toDate?: string;
  onFromDateChange?: (value: string) => void;
  onToDateChange?: (value: string) => void;
  onClearDates?: () => void;

  // ── Right: Navigation links (ID Card Group, Group Setting) ────────────────
  navLinks?: NavLinkConfig[];

  // ── Right: Arbitrary extra content ────────────────────────────────────────
  rightExtra?: React.ReactNode;

  className?: string;
}

// ─── Default options ──────────────────────────────────────────────────────────

const DEFAULT_SORT_OPTIONS: FilterOption[] = [
  { value: 'sr-asc',   label: (
    <div className="flex items-center gap-1">
      <ArrowUpDown size={11}/>
      <span>Sort: Newest</span>
    </div>
  ) },
  { value: 'name-asc', label: 'Name A to Z'  },
  { value: 'name-desc',label: 'Name Z to A'  },
];

// ─── NavLink renderer ─────────────────────────────────────────────────────────

// const NavLink: React.FC<NavLinkConfig> = ({ label, href, icon, onClick, active }) => {
//   const cls = [
//     'inline-flex items-center gap-[5px] h-[30px] px-[9px] text-[11px] font-semibold',
//     'border rounded transition-colors whitespace-nowrap',
//     active
//       ? 'bg-[#4361d8] text-white border-[#3451c7]'
//       : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
//   ].join(' ');

//   if (href) {
//     return <a href={href} className={cls}>{icon}{label}</a>;
//   }
//   return (
//     <button type="button" onClick={onClick} className={cls}>
//       {icon}{label}
//     </button>
//   );
// };

// ─── NavLink renderer ─────────────────────────────────────────────────────────

const NavLink: React.FC<NavLinkConfig> = ({ label, href, icon, onClick, active }) => {
  const cls = [
    'inline-flex items-center gap-[5px] h-[30px] px-[9px] text-[11px] font-semibold',
    'border rounded transition-colors whitespace-nowrap',
    active
      ? 'bg-purple-600 text-white border-purple-700' // Purple for Active state
      : 'bg-purple-600 text-white border-purple-700', // Light purple for Inactive state
  ].join(' ');

  if (href) {
    return <a href={href} className={cls}>{icon}{label}</a>;
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {icon}{label}
    </button>
  );
};

// ─── SearchFilterBar ──────────────────────────────────────────────────────────

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  // Image Sort
  showImageSort = true,
  onImageSort,
  // Sort
  showSortDropdown = true,
  sortOptions = DEFAULT_SORT_OPTIONS,
  sortValue = 'sr-asc',
  onSortChange,
  // Filters
  filters = [],
  // Clear
  onClearFilters,
  // Search
  searchPlaceholder = 'Search All...',
  searchValue = '',
  onSearchChange,
  // DateTime
  showDateTimeFilter = false,
  fromDate = '',
  toDate = '',
  onFromDateChange,
  onToDateChange,
  onClearDates,
  // Nav links
  navLinks = [],
  // Extra
  rightExtra,
  className = '',
}) => (
  <div
    className={[
      'flex items-center justify-between gap-2 w-full flex-nowrap overflow-x-auto',
      'px-5 py-[7px] min-h-[42px]',
      'bg-white border-b border-gray-200',
      className,
    ].join(' ')}
  >
    {/* ── LEFT ───────────────────────────────────────────────────────────── */}
    <div className="flex items-center gap-[5px] flex-1 min-w-0 flex-nowrap overflow-x-auto">

      {/* Image Sort */}
      {showImageSort && (
        <button
          type="button"
          onClick={onImageSort}
          className="inline-flex items-center gap-[6px] h-[30px] px-[10px] text-[11px]
          font-semibold bg-gray-500 border border-gray-400 rounded text-white
           transition-all"
        >
          <Image size={11} aria-hidden="true" />
          Image Sort
        </button>
      )}

      {/* Sort dropdown */}
      {showSortDropdown && (
        <FilterDropdown
          options={sortOptions}
          value={sortValue}
          onChange={onSortChange ?? (() => {})}
          minWidth={130}
        />
      )}

      {/* Dynamic filters (class / section / course / branch) */}
      {filters.map(f => (
        <FilterDropdown
          key={f.id}
          options={f.options}
          value={f.value}
          onChange={f.onChange}
          minWidth={110}
        />
      ))}

      {/* Clear all filters (✕)
      <button
        type="button"
        onClick={onClearFilters}
        title="Clear all filters"
        aria-label="Clear all filters"
        className="flex items-center justify-center w-[30px] h-[30px]
          bg-white border border-gray-300 rounded text-gray-400
          hover:bg-gray-50 hover:text-gray-600 transition-colors"
      >
        <X size={11} />
      </button> */}

      {/* Search box */}
      <SearchBox
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={onSearchChange ?? (() => {})}
        maxWidth="210px"
      />
    </div>

    {/* ── RIGHT ──────────────────────────────────────────────────────────── */}
    <div className="flex items-center gap-[6px] shrink-0">

      {/* DateTime range (Download list — admin only) */}
      {showDateTimeFilter && (
        <div className="flex items-center gap-[5px]">
          <span className="text-[11px] text-gray-500 font-medium whitespace-nowrap">
            From
          </span>
          <input
            type="datetime-local"
            value={fromDate}
            onChange={e => onFromDateChange?.(e.target.value)}
            placeholder="Select date & time"
            aria-label="From date"
            className="h-[30px] px-2 text-[11px] bg-white border border-gray-300 rounded
              text-gray-700 focus:outline-none focus:border-[#4361d8]
              focus:ring-1 focus:ring-[#4361d8]/20 transition-colors"
          />
          <span className="text-[11px] text-gray-500 font-medium whitespace-nowrap">
            To
          </span>
          <input
            type="datetime-local"
            value={toDate}
            onChange={e => onToDateChange?.(e.target.value)}
            placeholder="Select date & time"
            aria-label="To date"
            className="h-[30px] px-2 text-[11px] bg-white border border-gray-300 rounded
              text-gray-700 focus:outline-none focus:border-[#4361d8]
              focus:ring-1 focus:ring-[#4361d8]/20 transition-colors"
          />
          <button
            type="button"
            onClick={onClearDates}
            className="inline-flex items-center gap-[5px] h-[30px] px-[9px] text-[11px]
              font-semibold bg-red-500 hover:bg-red-600 text-white border border-red-600
              rounded transition-colors whitespace-nowrap"
          >
            <X size={10} />
            Clear
          </button>
        </div>
      )}

      {/* Nav links (ID Card Group / Group Setting) */}
      {navLinks.map((link, i) => (
        <NavLink key={i} {...link} />
      ))}

      {/* Arbitrary extra content */}
      {rightExtra}
    </div>
  </div>
);