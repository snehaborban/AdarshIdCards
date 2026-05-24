/**
 * GroupSettingActionBar — templates-partials-groupsetting-actionbar.html
 * Full action bar (left + right) for the Group Settings page.
 * LEFT:  All/Name/Status filter dropdown + search
 * RIGHT: Add / Edit / View | Delete / Active | Create with XLSX / Download Fields
 */
import React, { useState } from 'react';
import { Plus, Pen, Eye, Trash2, ToggleRight, FileSpreadsheet, FileText, Check } from 'lucide-react';
import { ActionBar } from '../../../components/shared/action-bar';
import { FilterDropdown } from '../../../components/ui/dropdown-menu';
import { SearchBox } from '../../../components/ui/input';
import { Btn, BtnGroup, BtnSeparator } from '../../../components/ui/button';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GroupSettingActionBarProps {
  hasSelection?:    boolean;
  canAdd?:          boolean;
  canEdit?:         boolean;
  canDelete?:       boolean;
  canToggleStatus?: boolean;
  showXlsxButtons?: boolean;   // super_admin or admin_staff with add perm

  onAdd?:              () => void;
  onEdit?:             () => void;
  onView?:             () => void;
  onDelete?:           () => void;
  onToggleActive?:     () => void;
  onCreateFromXlsx?:   () => void;
  onDownloadFields?:   () => void;
}

// ─── GroupSettingActionBar ────────────────────────────────────────────────────

const FILTER_OPTS = [
  { value: 'all',    label: 'All'    },
  { value: 'name',   label: 'Name'   },
  { value: 'status', label: 'Status' },
];

export const GroupSettingActionBar: React.FC<GroupSettingActionBarProps> = ({
  hasSelection    = false,
  canAdd          = true,
  canEdit         = true,
  canDelete       = true,
  canToggleStatus = true,
  showXlsxButtons = true,
  onAdd,
  onEdit,
  onView,
  onDelete,
  onToggleActive,
  onCreateFromXlsx,
  onDownloadFields,
}) => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  return (
    <ActionBar
      left={
        <>
          <FilterDropdown
            options={FILTER_OPTS}
            value={filter}
            onChange={setFilter}
            minWidth={90}
          />
          <SearchBox
            placeholder="Search All..."
            value={search}
            onChange={setSearch}
            maxWidth="200px"
          />
        </>
      }
      right={
        <>
          {/* Add / Edit / View */}
          <BtnGroup>
            {canAdd  && <Btn variant="primary" icon={<Plus size={10}/>} onClick={onAdd}>Add</Btn>}
            {canEdit && <Btn variant="neutral" icon={<Pen  size={10}/>} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>}
            <Btn variant="neutral" icon={<Eye size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>
          </BtnGroup>

          <BtnSeparator />

          {/* Delete / Active */}
          <BtnGroup>
            {canDelete       && <Btn variant="danger"  icon={<Trash2      size={10}/>} disabled={!hasSelection} onClick={onDelete}>Delete</Btn>}
            {canToggleStatus && <Btn variant="warning" icon={<Check       size={10}/>} disabled={!hasSelection} onClick={onToggleActive}>Active</Btn>}
          </BtnGroup>

          {/* XLSX buttons */}
          {showXlsxButtons && (
            <>
              <BtnSeparator />
              <BtnGroup>
                <Btn variant="success" icon={<FileSpreadsheet size={10}/>} onClick={onCreateFromXlsx}
                  title="Create table directly from an XLSX file">
                  Create with XLSX
                </Btn>
                <Btn variant="neutral" icon={<FileText size={10}/>} disabled={!hasSelection}
                  onClick={onDownloadFields} title="Download selected table field headings as TXT">
                  Download Fields
                </Btn>
              </BtnGroup>
            </>
          )}
        </>
      }
    />
  );
};