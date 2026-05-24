import React, { useState } from 'react';
import {
  Plus, Pen, Eye, Link, Trash2, ToggleRight,
} from 'lucide-react';
import { Topbar } from '../../../components/shared/topbar';
import { ActionBar } from '../../../components/shared/action-bar';
import { GlobalSearchBtn } from '../components/dashboard-topbar';
import { GrayBtn} from '../../../components/ui/GrayBtn';
import { FilterDropdown } from '../../../components/ui/dropdown-menu';
import { SearchBox } from '../../../components/ui/input';

const STAFF = [
  { id:1, name:'Anjali Gupta',  email:'anjali@school.com', client:'Roshan Test School', status:'active'   },
  { id:2, name:'Sunita Verma',  email:'sunita@mguh.com',   client:'MGU Hospital',        status:'active'   },
  { id:3, name:'Ramesh Kumar',  email:'ramesh@vivek.com',  client:'Vivek Constructions', status:'inactive' },
  { id:4, name:'Priya Sharma',  email:'priya@school.com',  client:'Roshan Test School',  status:'active'   },
];

const STATUS_OPTS = [
  { value:'all',      label:'All Status' },
  { value:'active',   label:'Active'     },
  { value:'inactive', label:'Inactive'   },
];

const CLIENT_OPTS = [
  { value:'all', label:'All Clients'         },
  { value:'c1',  label:'Roshan Test School'  },
  { value:'c2',  label:'MGU Hospital'         },
  { value:'c3',  label:'Vivek Constructions' },
];

// ─── ManageAssistant ──────────────────────────────────────────────────────────

interface ManageAssistantProps {
  role?: 'assistant' | 'operator';
}

export const ManageAssistant: React.FC<ManageAssistantProps> = ({
  role = 'assistant',
}) => {
  const [status,   setStatus]   = useState('all');
  const [client,   setClient]   = useState('all');
  const [search,   setSearch]   = useState('');
  const isAssistant = role === 'assistant';
  const pageTitle   = isAssistant ? 'Manage Assistant' : 'Manage Operator';

  const visible = STAFF.filter(s => {
    if (status !== 'all' && s.status !== status) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) &&
        !s.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <Topbar
        breadcrumbs={[
          { label: 'Home', href: '/', isHome: true },
          { label: pageTitle },
        ]}
        navRight={<GlobalSearchBtn />}
      />

      {/* ── ActionBar ──────────────────────────────────────────────────────── */}
      <ActionBar
        left={
          <>
          <div className="flex items-center gap-2">
            {/* All Status ▾ — both pages */}
            <FilterDropdown className="[&_*]:!font-normal"
              options={STATUS_OPTS}
              value={status}
              onChange={setStatus}
              minWidth={110}
            />

            {/* All Clients ▾ — assistant only */}
            {isAssistant && (
              <FilterDropdown className="[&_*]:!font-normal"
                options={CLIENT_OPTS}
                value={client}
                onChange={setClient}
                minWidth={120}
              />
            )}

            {/* Search box — same line */}
            <SearchBox
              placeholder="Search All..."
              value={search}
              onChange={setSearch}
              maxWidth=" 320px"
            />
          </div>
          </>
        }
        right={
          /* Single flat row — no separators — matches screenshots exactly */
          <div className="flex items-center gap-[3px]">
            {/* + Add — primary blue */}
            <GrayBtn
              variant="primary"
              icon={<Plus size={10} strokeWidth={2.5}/>}
            >
              Add
            </GrayBtn>

            {/* Edit, View — gray pill */}
            <GrayBtn icon={<Pen  size={10}/>} >Edit</GrayBtn>
            <GrayBtn icon={<Eye  size={10}/>} >View</GrayBtn>

            {/* Assign — assistant only, gray pill */}
            {isAssistant && (
              <GrayBtn icon={<Link size={10}/>} >Assign</GrayBtn>
            )}

            {/* Delete, Active — gray pill */}
            <GrayBtn icon={<Trash2      size={10}/>} >Delete</GrayBtn>
            <GrayBtn icon={<ToggleRight size={10}/>} >Active</GrayBtn>
          </div>
        }
      />
      </div>
  );
};