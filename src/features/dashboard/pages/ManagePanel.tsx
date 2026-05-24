/**
 * ManagePanel — screenshots Image 3–10 (batch 1)
 * Manage Panel page with 8 tabs.
 * Each tab has its own action bar content matching the screenshots exactly.
 */
import React, { useState } from 'react';
import { Bell, Mail, Activity, Briefcase, HardDrive,
         FileDown, Server, RefreshCw, Plus, Search,
         RotateCcw, Trash2, Calendar, Shield } from 'lucide-react';

import { PanelTopbar } from '../components/panel-topbar';
import { ActionBar } from '../../../components/shared/action-bar';
import { Btn, BtnGroup } from '../../../components/ui/button';
import { FilterDropdown } from '../../../components/ui/dropdown-menu';
import { SearchBox } from '../../../components/ui/input';

// ─── Tab config ───────────────────────────────────────────────────────────────

type PanelTab = 'notifications' | 'sessions' | 'email' | 'logs' | 'batch' | 'backups' | 'templates' | 'system';

const TABS: { key: PanelTab; label: string; icon: React.ReactNode }[] = [
  { key: 'notifications', label: 'Notifications',      icon: <Bell size={12}/>       },
  { key: 'sessions',      label: 'Sessions',            icon: <RotateCcw size={12}/> },
  { key: 'email',         label: 'Email Management',    icon: <Mail size={12}/>      },
  { key: 'logs',          label: 'Logs & Updates',      icon: <Activity size={12}/> },
  { key: 'batch',         label: 'Batch Jobs',          icon: <Briefcase size={12}/> },
  { key: 'backups',       label: 'Backups',             icon: <HardDrive size={12}/> },
  { key: 'templates',     label: 'Download Templates',  icon: <FileDown size={12}/>  },
  { key: 'system',        label: 'System & Server',     icon: <Server size={12}/>    },
];

// ─── Tab strip ────────────────────────────────────────────────────────────────

const TabStrip: React.FC<{ active: PanelTab; onChange: (t: PanelTab) => void }> = ({ active, onChange }) => (
  <div className="flex items-end gap-0 px-5 bg-white border-r border-gray-400 overflow-x-auto">
    {TABS.map(({ key, label, icon }) => (
      <button
        key={key}
        type="button"
        onClick={() => onChange(key)}
        className={[
          'inline-flex items-center gap-[5px] px-3 h-[42px] text-[12px]',
          'font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0',
          active === key
            ? 'text-[#4361d8] border-[#4361d8]  bg-gray-100'
            : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-400 ',
        ].join(' ')}
      >
        {icon} {label}
      </button>
    ))}
  </div>
);

// ─── Per-tab action bars & content ────────────────────────────────────────────

const NotificationsTab: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <ActionBar
        left={
          <div className="flex items-center gap-2 ">
            <SearchBox placeholder="Search notifications..." value={search} onChange={setSearch} maxWidth="200px"/>
            <Btn className="!font-normal" variant="danger"  icon={<span className="text-[9px]">⏻</span>}>Enable Maintenance</Btn>
            <Btn className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} variant="neutral"  icon={<span className="text-[9px]">⚠</span>} >Domain Not Found</Btn>
            <Btn className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} variant="neutral"  icon={<RefreshCw size={10}/>}>Refresh</Btn>
            <Btn className="!font-medium" variant="primary" icon={<Plus size={10}/>}>New Notification</Btn>
          </div>
        }
        right={
          <div className="flex items-center gap-2 text-[11px] font-semibold ">
            <span className="px-1.5 py-1.5 flex items-center gap-1 text-gray-600  bg-gray-100 border border-gray-400 rounded"><Bell size={11}/> 19</span>
            <span className="px-1.5 py-1.5 flex items-center gap-1 text-gray-600  bg-gray-100 border border-gray-400 rounded">👥 5</span>
            <span className="px-1.5 py-1.5 flex items-center gap-1 text-gray-600  bg-gray-100 border border-gray-400 rounded">👤 11</span>
            <span className="px-1.5 py-1.5 flex items-center gap-1 text-gray-600 bg-gray-100 border border-gray-400 rounded">⚠ 3</span>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded font-bold border">Maintenance: Inactive</span>
            <span className="px-2.5 py-1 bg-gray-100 text-blue-600 rounded font-bold border">Domain Mode: Off</span>
          </div>
        }
      />
      <div className="p-6 text-[12px] text-gray-400 text-center">Notification list appears here.</div>
    </>
  );
};

const SessionsTab: React.FC = () => (
  <>
    <ActionBar
      left={
        <div className="flex items-center gap-2">
          <span className="text-[#4361d8] text-[13px]"><RotateCcw size={14}/></span>
          <span className="text-[12px] font-semibold text-gray-700">Active Sessions</span>
          <span className="text-[11px] text-green-600 font-semibold">Manage user sessions and force logout</span>
        </div>
      }
      right={<Btn variant="neutral" className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} icon={<RefreshCw size={10}/>}>Refresh</Btn>}
    />
    <div className="p-6 text-[12px] text-gray-400 text-center">Active sessions table appears here.</div>
  </>
);
const EmailTab: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <ActionBar
        left={
          <>
          <div className="flex items-center gap-2 ">
            <SearchBox placeholder="Search recipient, email, subject..." value={search} onChange={setSearch} maxWidth="220px"/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'all',label:'All Statuses'},{value:'sent',label:'Sent'},{value:'failed',label:'Failed'}]} value="all" onChange={()=>{}} minWidth={120}/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'all',label:'All Types'},{value:'notif',label:'Notification'}]} value="all" onChange={()=>{}} minWidth={110}/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'latest',label:'Latest'},{value:'oldest',label:'Oldest'}]} value="latest" onChange={()=>{}} minWidth={90}/>
            <Btn variant="primary" icon={<Plus size={10}/>}>Add New Email</Btn>
            <Btn variant="neutral"  className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}}  icon={<RefreshCw size={10}/>}>Refresh</Btn>
          </div>
          </>
        }
        
        right={   
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-2">
              {[
                { icon: "🕜", count: 10, bg: "bg-blue-100", border: "border-blue-200", text: "text-blue-700" },
                { icon: "⌛", count: 9, bg: "bg-yellow-100", border: "border-yellow-300", text: "text-orange-400" },
                { icon: "✅", count: 753, bg: "bg-green-100", border: "border-green-400", text: "text-green-600" },
                { icon: "❌", count: 1, bg: "bg-red-100", border: "border-red-300", text: "text-red-500" },
              ].map(({ icon, count, bg, border, text }, i) => (
                <div key={i} className={`flex items-center gap-1 px-2 py-1 rounded border ${bg} ${border}`}>
                  <span className="text-xs">{icon}</span>
                  <span className={`text-xs font-medium ${text}`}>{count}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />
      <div className="p-6 text-[12px] text-gray-400 text-center">Email management table appears here.</div>
    </>
  );
};

const LogsTab: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <ActionBar
        left={
          <>
          <div className="flex items-center gap-2 ">
            <SearchBox className="!w-58" placeholder="Search users, updates, logs, tasks..." value={search} onChange={setSearch} maxWidth="320px"/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'system',label:'System Logs'},{value:'user',label:'User Logs'}]} value="system" onChange={()=>{}} minWidth={120}/>
            <FilterDropdown className="[&_*]:!font-normal"options={[{value:'all',label:'All User Types'}]} value="all" onChange={()=>{}} minWidth={130}/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'all',label:'All Task Status'}]} value="all" onChange={()=>{}} minWidth={130}/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'all',label:'All Update Actions'}]} value="all" onChange={()=>{}} minWidth={150}/>
          </div>
          </>
        }
        right={
          <>
            <Btn variant="neutral"  className="!font-normal !bg-gray-200" style={{ 'color':'blue', 'border':'1px solid blue'}} icon={<RefreshCw size={10}/>}>Reset Filters</Btn>
            <Btn variant="warning" icon={<Shield size={10}/>}>Log Deletion Guard</Btn>
            <Btn variant="neutral" className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} icon={<RefreshCw size={10}/>}>Refresh</Btn>
          </>
        }
      />
      <div className="p-6 text-[12px] text-gray-400 text-center">Logs & updates table appears here.</div>
    </>
  );
};

const BatchJobsTab: React.FC = () => (
  <>
    <ActionBar
      left={
        <div className="flex items-center gap-2">
          
          <Btn variant="neutral" className="!bg-gray-100">
            <div className="flex items-center gap-1">
            <span className="text-[#4361d8]"><Briefcase size={14}/></span><span className="text-[12px] font-semibold text-blue-700 ">Batch Jobs</span>
            </div>
          </Btn>
          <span className="text-[11px] text-gray-400">Track active, pending, completed, and failed tasks in real time.</span>
        </div>
      }
      right={
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-gray-400">Updated 01:34 AM</span>
          <Btn variant="neutral" className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} icon={<RefreshCw size={10}/>}>Refresh</Btn>
        </div>
      }
    />
    <div className="p-6 text-[12px] text-gray-400 text-center">Batch jobs list appears here.</div>
  </>
);

const BackupsTab: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <ActionBar
        left={
          <>
          <div className="flex items-center gap-2 ">
            <SearchBox placeholder="Search backup ID, school..." value={search} onChange={setSearch} maxWidth="200px"/>
            <FilterDropdown className="[&_*]:!font-normal" options={[{value:'all',label:'All Status'},{value:'ok',label:'Success'},{value:'fail',label:'Failed'}]} value="all" onChange={()=>{}} minWidth={110}/>
            <input type="date" className="h-[30px] px-2 text-[11px] border border-gray-300 rounded text-gray-700 focus:outline-none focus:border-[#4361d8]"/>
            <input type="date" className="h-[30px] px-2 text-[11px] border border-gray-300 rounded text-gray-700 focus:outline-none focus:border-[#4361d8]"/>
            <Btn variant="neutral" className="!font-normal !bg-gray-100 !border" style={{ 'color':'purple'}} icon={<Trash2 size={10}/>}>Clear</Btn>
          </div>
          </>
        }
        right={
          <>
            <Btn variant="primary" icon={<HardDrive size={10}/>}>Take Backup</Btn>
            <Btn variant="neutral" className="!font-normal !bg-gray-100 !border" style={{ 'color':'purple'}} icon={<RefreshCw size={10}/>}>Refresh</Btn>
          </>
        }
      />
      <div className="p-6 text-[12px] text-gray-400 text-center">Backups list appears here.</div>
    </>
  );
};

const DownloadTemplatesTab: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <ActionBar
        left={<SearchBox placeholder="Search template name, foo..." value={search} onChange={setSearch} maxWidth="240px"/>}
        right={<Btn variant="primary" icon={<Plus size={10}/>}>New Template</Btn>}
      />
      <div className="p-6 text-[12px] text-gray-400 text-center">Download templates list appears here.</div>
    </>
  );
};

const SystemServerTab: React.FC = () => (
  <>
    <ActionBar
      left={
        <div className="flex items-center gap-2">
          <span className="text-[#4361d8]"><Server size={14}/></span>
          <span className="text-[12px] font-bold text-gray-700">Server Snapshot</span>
        </div>
      }
      right={
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-gray-400">Not fetched yet</span>
          <Btn variant="neutral" className="!font-normal" style={{ 'color':'blue', 'border':'1px solid blue'}} icon={<RefreshCw size={10}/>}>Fetch Snapshot</Btn>
        </div>
      }
    />
    <div className="p-6 text-[12px] text-gray-400 text-center">Server snapshot details appear here.</div>
  </>
);

// ─── ManagePanel ──────────────────────────────────────────────────────────────

export const ManagePanel: React.FC = () => {
  const [tab, setTab] = useState<PanelTab>('notifications');

  const tabContent: Record<PanelTab, React.ReactNode> = {
    notifications: <NotificationsTab />,
    sessions:      <SessionsTab />,
    email:         <EmailTab />,
    logs:          <LogsTab />,
    batch:         <BatchJobsTab />,
    backups:       <BackupsTab />,
    templates:     <DownloadTemplatesTab />,
    system:        <SystemServerTab />,
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <PanelTopbar
        breadcrumbs={[
          { label: 'Home', href: '/', isHome: true },
          { label: 'Manage Panel' },
        ]}
      />
      <TabStrip active={tab} onChange={setTab} />
      <div className="flex-1 min-h-0 overflow-y-auto bg-gray-50">
        {tabContent[tab]}
      </div>
    </div>
  );
};