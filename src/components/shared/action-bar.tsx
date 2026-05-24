import React from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ActionBarProps {
  /** Content placed on the left side (filters, search, pills …) */
  left?: React.ReactNode;
  /** Content placed on the right side (action buttons, counts …) */
  right?: React.ReactNode;
  /** Optional id for the root element */
  id?: string;
  /** Extra Tailwind classes for the root element */
  className?: string;
}

// ─── ActionBar ────────────────────────────────────────────────────────────────

export const ActionBar: React.FC<ActionBarProps> = ({
  left,
  right,
  id,
  className = '',
}) => (
  <div
    id={id}
    className={[
      // layout
      'flex items-center justify-between gap-2 flex-wrap',
      // spacing — matches Django partials (px-5 py-2)
      'px-5 py-[7px] min-h-[42px]',
      // appearance
      'bg-white border-b border-gray-200',
      className,
    ].join(' ')}
  >
    {/* Left slot */}
    <div className="flex items-center gap-[3px] flex-wrap">
      {left}
    </div>

    {/* Right slot — pushed to the far right */}
    {right !== undefined && right !== null && (
      <div className="flex items-center gap-[3px] flex-wrap ml-auto">
        {right}
      </div>
    )}
  </div>
);