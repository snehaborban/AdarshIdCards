import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchBoxProps {
  placeholder?: string;
  /** Controlled value */
  value: string;
  onChange: (value: string) => void;
  className?: string;
  /** Inline max-width (default '220px') */
  maxWidth?: string;
  /** Input id for label association */
  inputId?: string;
}

// ─── SearchBox ────────────────────────────────────────────────────────────────

export const SearchBox: React.FC<SearchBoxProps> = ({
  placeholder = 'Search All...',
  value,
  onChange,
  className = '',
  maxWidth = '220px',
  inputId,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div
      className={`relative flex items-center ${className}`}
      style={{ maxWidth, width: '100%' }}
    >
      {/* Leading icon */}
      <Search
        size={12}
        className="absolute left-[8px] text-gray-400 pointer-events-none shrink-0"
        aria-hidden="true"
      />

      {/* Input */}
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full h-[30px] pl-[26px] pr-[24px] text-[11px]
          bg-white border border-gray-300 rounded text-gray-700
          placeholder-gray-400
          focus:outline-none focus:border-[#4361d8] focus:ring-1 focus:ring-[#4361d8]/20
          transition-colors"
      />

      {/* Clear button */}
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-[5px] flex items-center justify-center
            w-[18px] h-[18px] rounded-full text-gray-400
            hover:bg-gray-200 hover:text-gray-600 transition-colors"
        >
          <X size={9} />
        </button>
      )}
    </div>
  );
};