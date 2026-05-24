import React from 'react';

export type GrayBtnVariant = 'default' | 'primary' | 'purple' | 'active';

export interface GrayBtnProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GrayBtnVariant;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const variantCls: Record<GrayBtnVariant, string> = {
  default: 'bg-gray-200 hover:bg-gray-200 text-gray-600',
  primary: 'bg-[#4361d8] hover:bg-[#3451c7] text-white',
  purple:  'bg-gray-100 hover:bg-gray-200 text-purple-600',
  active:  'bg-white text-[#4361d8]',
};

export const GrayBtn: React.FC<GrayBtnProps> = ({
  variant  = 'default',
  icon,
  children,
  disabled,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    disabled={disabled}
    className={[
      'inline-flex items-center gap-[5px] h-[28px] px-[9px]',
      'text-[11px] font-semibold rounded-[3px]',
      'transition-colors whitespace-nowrap select-none',
      variantCls[variant],
      disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
      className,
    ].join(' ')}
  >
    {icon && <span className="flex items-center shrink-0 leading-none">{icon}</span>}
    <span>{children}</span>
  </button>
);