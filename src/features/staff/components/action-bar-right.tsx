/**
 * StaffActionBarRight — templates-partials-staff-actionbarright.html
 * Right-side action buttons for Manage Assistant / Manage Operator pages.
 * Labels switch between "Operator" and "Assistant" based on `role`.
 */
import React from 'react';
import { Plus, Pen, Eye, Link, Trash2, ToggleRight } from 'lucide-react';
import { Btn, BtnGroup, BtnSeparator } from '../../../components/ui/button';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface StaffActionBarRightProps {
  /** Determines button labels ('assistant' | 'operator') */
  role?: 'assistant' | 'operator';
  hasSelection?:    boolean;
  canManage?:       boolean;
  /** Show Assign button (client staff only) */
  showAssign?:      boolean;

  onAdd?:    () => void;
  onEdit?:   () => void;
  onView?:   () => void;
  onAssign?: () => void;
  onDelete?: () => void;
  onActive?: () => void;
}

// ─── StaffActionBarRight ──────────────────────────────────────────────────────

export const StaffActionBarRight: React.FC<StaffActionBarRightProps> = ({
  role         = 'assistant',
  hasSelection = false,
  canManage    = true,
  showAssign   = false,
  onAdd,
  onEdit,
  onView,
  onAssign,
  onDelete,
  onActive,
}) => {
  const label = role === 'operator' ? 'Operator' : 'Assistant';

  return (
    <div className="flex items-center gap-[3px] flex-wrap">
      {/* Add / Edit / View */}
      <BtnGroup>
        {canManage && (
          <Btn variant="primary" icon={<Plus size={10} />}
            title={`Add New ${label}`} onClick={onAdd}>
            Add
          </Btn>
        )}
        {canManage && (
          <Btn variant="neutral" icon={<Pen size={10} />}
            disabled={!hasSelection} title={`Edit ${label}`} onClick={onEdit}>
            Edit
          </Btn>
        )}
        {canManage && (
          <Btn variant="neutral" icon={<Eye size={10} />}
            disabled={!hasSelection} title={`View ${label}`} onClick={onView}>
            View
          </Btn>
        )}
      </BtnGroup>

      {/* Assign (client staff only) */}
      {showAssign && (
        <>
          <BtnSeparator />
          <BtnGroup>
            <Btn variant="neutral" icon={<Link size={10} />}
              disabled={!hasSelection} title="Assign Groups / Classes / Sections"
              onClick={onAssign}>
              Assign
            </Btn>
          </BtnGroup>
        </>
      )}

      <BtnSeparator />

      {/* Delete / Active */}
      <BtnGroup>
        {canManage && (
          <Btn variant="danger" icon={<Trash2 size={10} />}
            disabled={!hasSelection} title={`Delete ${label}`} onClick={onDelete}>
            Delete
          </Btn>
        )}
        {canManage && (
          <Btn variant="warning" icon={<ToggleRight size={10} />}
            disabled={!hasSelection} title={`Toggle ${label} Status`} onClick={onActive}>
            Active
          </Btn>
        )}
      </BtnGroup>
    </div>
  );
};