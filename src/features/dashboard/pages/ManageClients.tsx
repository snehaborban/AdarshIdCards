import React, { useState } from 'react';
import {
  Send,
  Plus,
  Pen,
  Eye,
  Users,
  Trash2,
  ToggleRight,
  Settings,
  IdCard,
} from 'lucide-react';

import { Topbar } from '../../../components/shared/topbar';
import { ActionBar } from '../../../components/shared/action-bar';
import { GrayBtn } from '@/components/ui/GrayBtn';
import { FilterDropdown } from '../../../components/ui/dropdown-menu';
import { GlobalSearchBtn } from '../components/dashboard-topbar';
import { SearchBox } from '../../../components/ui/input';

const ALL_OPTS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

type Props = {
  setRoute: React.Dispatch<React.SetStateAction<any>>;
};

type StatusTab = 'All' | 'Active' | 'Inactive';

const tabs: StatusTab[] = ['All', 'Active', 'Inactive'];

export const ManageClients: React.FC<Props> = ({ setRoute }) => {
  const [tab, setTab] = useState<StatusTab>('All');
  const [allDrop, setAllDrop] = useState('all');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Topbar */}
      <Topbar
        breadcrumbs={[
          { label: 'Home', href: '/', isHome: true },
          { label: 'Manage Clients' },
        ]}
        navRight={<GlobalSearchBtn />}
      />

      {/* ActionBar */}
      <ActionBar
        left={
          <div className="flex items-center gap-2">

            {/* Tabs */}
            <div className="flex rounded-md border border-gray-300 bg-gray-100 p-1 w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-2 py-1 text-sm rounded transition ${
                    activeTab === tab
                      ? 'bg-white rounded-full border-gray-200 text-blue-600'
                      : 'border-transparent text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Dropdown */}
            <FilterDropdown
              options={ALL_OPTS}
              value={allDrop}
              onChange={setAllDrop}
              minWidth={80}
            />

            {/* Search */}
            <SearchBox
              placeholder="Search All..."
              value={search}
              onChange={setSearch}
              maxWidth="210px"
            />
          </div>
        }

        right={
          <div className="flex items-center gap-[3px]">

            <GrayBtn
              variant="purple"
              icon={<Send size={10} />}
            >
              Message
            </GrayBtn>

            <GrayBtn
              variant="primary"
              icon={<Plus size={10} strokeWidth={2.5} />}
            >
              Add
            </GrayBtn>

            <GrayBtn icon={<Pen size={10} />}>
              Edit
            </GrayBtn>

            <GrayBtn icon={<Eye size={10} />}>
              View
            </GrayBtn>

            <GrayBtn icon={<Users size={10} />}>
              Staff
            </GrayBtn>

            <GrayBtn icon={<Trash2 size={10} />}>
              Delete
            </GrayBtn>

            <GrayBtn icon={<ToggleRight size={10} />}>
              Active
            </GrayBtn>

            <GrayBtn
              onClick={() => setRoute('group_settings')}
              icon={<Settings size={10} />}
            >
              Group Setting
            </GrayBtn>

            <GrayBtn
              onClick={() => setRoute('idcard_group')}
              icon={<IdCard size={10} />}
            >
              ID Card Group
            </GrayBtn>

          </div>
        }
      />

    </div>
  );
};