import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FilterOption {
  value: string;
  label: React.ReactNode;
}

export interface FilterDropdownProps {
  /** Visible options list */
  options: FilterOption[];
  /** Currently selected value */
  value: string;
  /** Called when user picks a new option */
  onChange: (value: string) => void;
  /** Optional extra classes on the root element */
  className?: string;
  /** Minimum width of the open panel (default 120px) */
  minWidth?: number;
}

// ─── FilterDropdown ───────────────────────────────────────────────────────────

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  options,
  value,
  onChange,
  className = '',
  minWidth = 120,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find(o => o.value === value) ?? options[0];

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-[5px] h-[30px] px-[9px] text-[11px] font-semibold
          bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-50
          transition-colors whitespace-nowrap select-none"
      >
        <span>{selected?.label ?? value}</span>
        <ChevronDown
          size={10}
          className={`transition-all duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Options panel */}
      {open && (
        <div
          role="listbox"
          // style={{ minWidth }}
          className="fixed z-[9999] bg-white border border-gray-200 max-w-[100px]
            rounded shadow-md py-[3px]"
        >
          {options.map(opt => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                type="button"
                onClick={() => { onChange(opt.value); setOpen(false); }}
                className={[
                  'w-full text-left px-3 py-[6px] text-[11px] transition-colors whitespace-nowrap',
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-700',
                ].join(' ')}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};