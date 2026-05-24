import React from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type BtnVariant =
  | 'primary'     // indigo filled  →  + Add, + New …
  | 'neutral'     // white + gray border  →  Edit, View …
  | 'danger'      // red filled  →  Delete
  | 'warning'     // amber filled  →  Active / toggle
  | 'success'     // green filled  →  Verify Selected, Create with XLSX
  | 'amber'       // orange filled  →  Reupload Image
  | 'purple'      // purple filled  →  Download Images/Word/Excel/PDF
  | 'blue'        // blue filled  →  Upload XLSX, Add (idcard)
  | 'gray'        // light gray  →  View (idcard)
  | 'green'       // green  →  Approve, Verify
  | 'red'         // red  →  Unverify, Disapprove
  | 'dangerZone'
  | 'outline' // dark red  →  Delete Permanent

export type BtnSize = 'sm' | 'md' | 'lg';

export interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: BtnSize;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

// ─── Variant & size maps ──────────────────────────────────────────────────────

const variantCls: Record<BtnVariant, string> = {
  primary:    'bg-[#4361d8] hover:bg-[#3451c7] text-white border border-[#3451c7]',
  neutral:    'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300',
  danger:     'bg-red-600 hover:bg-red-700 text-white border border-red-700',
  warning:    'bg-amber-500 hover:bg-amber-600 text-white border border-amber-600',
  success:    'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700',
  amber:      'bg-amber-500 hover:bg-amber-600 text-white border border-amber-600',
  purple:     'bg-[#9333ea] hover:bg-[#7e22ce] text-white border border-[#7e22ce]',
  blue:       'bg-[#4361d8] hover:bg-[#3451c7] text-white border border-[#3451c7]',
  gray:       'bg-white hover:bg-gray-50 text-gray-600 border border-gray-300',
  green:      'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700',
  red:        'bg-red-500 hover:bg-red-600 text-white border border-red-600',
  dangerZone: 'bg-red-700 hover:bg-red-800 text-white border border-red-800',
  outline:    'border border-gray-300 bg-white text-gray-700',
};

const sizeCls: Record<BtnSize, string> = {
  sm: 'h-[26px] px-2 text-[10px] gap-[5px]',
  md: 'h-[30px] px-[9px] text-[11px] gap-[6px]',
  lg: 'h-[34px] px-3 text-xs gap-[7px]',
};

// ─── Btn ──────────────────────────────────────────────────────────────────────

export const Btn: React.FC<BtnProps> = ({
  variant = 'neutral',
  size = 'md',
  icon,
  children,
  disabled,
  className = '',
  ...rest
}) => (
  <button
    {...rest}
    disabled={disabled}
    className={[
      'inline-flex items-center justify-center rounded font-semibold',
      'transition-colors duration-100 select-none whitespace-nowrap',
      sizeCls[size],
      variantCls[variant],
      disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
      className,
    ].join(' ')}
  >
    {icon && <span className="flex items-center shrink-0 leading-none">{icon}</span>}
    {children !== undefined && children !== null && (
      <span className="leading-none">{children}</span>
    )}
  </button>
);

// ─── BtnGroup ─────────────────────────────────────────────────────────────────

export const BtnGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`flex items-center gap-[3px] ${className}`}>{children}</div>
);

// ─── BtnSeparator ─────────────────────────────────────────────────────────────

export const BtnSeparator: React.FC = () => (
  <div
    className="w-px self-stretch bg-gray-200 mx-1 shrink-0"
    style={{ minHeight: 20 }}
    aria-hidden="true"
  />
);
