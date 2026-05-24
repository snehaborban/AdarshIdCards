/**
 * ClientActionBarRight — templates-partials-client-action-bar-right.html
 * Right-side action buttons for the Manage Clients page.
 * Renders: Message | Add / Edit / View / Staff / Delete / Active | Group Setting / ID Card Group
 */
import React from 'react';
import { Plus, Pen, Eye, Users, Trash2, ToggleRight,
         Settings, IdCard, Send } from 'lucide-react';
import { Btn, BtnGroup, BtnSeparator } from '../../../components/ui/button';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ClientActionBarRightProps {
  /** Whether a row is selected (enables Edit/View/Staff/Delete/Active) */
  hasSelection?: boolean;
  /** Show manage buttons (Add/Edit/Staff/Delete/Active/Message) */
  canManageClients?: boolean;
  /** Show Group Setting & ID Card Group buttons */
  showGroupButtons?: boolean;
  /** Super admin can delete */
  isSuperAdmin?: boolean;

  onMessage?:      () => void;
  onAdd?:          () => void;
  onEdit?:         () => void;
  onView?:         () => void;
  onStaff?:        () => void;
  onDelete?:       () => void;
  onToggleActive?: () => void;
  onGroupSetting?: () => void;
  onIDCardGroup?:  () => void;
}

// ─── ClientActionBarRight ─────────────────────────────────────────────────────

export const ClientActionBarRight: React.FC<ClientActionBarRightProps> = ({
  hasSelection      = false,
  canManageClients  = true,
  showGroupButtons  = true,
  isSuperAdmin      = false,
  onMessage,
  onAdd,
  onEdit,
  onView,
  onStaff,
  onDelete,
  onToggleActive,
  onGroupSetting,
  onIDCardGroup,
}) => (
  <div className="flex items-center gap-[3px] flex-wrap">

    {/* Message */}
    {canManageClients && (
      <>
        <BtnGroup>
          <Btn variant="neutral" icon={<Send size={10} />} onClick={onMessage}>
            Message
          </Btn>
        </BtnGroup>
        <BtnSeparator />
      </>
    )}

    {/* CRUD group */}
    <BtnGroup>
      {canManageClients && (
        <Btn variant="primary" icon={<Plus size={10} />} onClick={onAdd}>Add</Btn>
      )}
      {canManageClients && (
        <Btn variant="neutral" icon={<Pen size={10} />} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>
      )}
      <Btn variant="neutral" icon={<Eye size={10} />} disabled={!hasSelection} onClick={onView}>View</Btn>
      {canManageClients && (
        <Btn variant="neutral" icon={<Users size={10} />} disabled={!hasSelection} onClick={onStaff}>Staff</Btn>
      )}
      {isSuperAdmin && (
        <Btn variant="danger" icon={<Trash2 size={10} />} disabled={!hasSelection} onClick={onDelete}>Delete</Btn>
      )}
      {canManageClients && (
        <Btn variant="warning" icon={<ToggleRight size={10} />} disabled={!hasSelection} onClick={onToggleActive}>Active</Btn>
      )}
    </BtnGroup>

    {/* Group buttons*/}
    {showGroupButtons && (
      <>
        {/* <BtnSeparator /> */}
        <BtnGroup>
          <Btn
            variant="purple"
            icon={<Settings size={10} />}
            onClick={onGroupSetting}
          >
            Group Setting
          </Btn>

          <Btn
            variant="purple"
            icon={<IdCard size={10} />}
            onClick={onIDCardGroup}
          >
            ID Card Group
          </Btn>
        </BtnGroup>
      </>
    )} 
  </div>
);