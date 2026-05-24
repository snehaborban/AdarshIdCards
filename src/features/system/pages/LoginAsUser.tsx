/**
 * UserOptions — templates-impersonate-login-as-user.html
 * Pro User feature page: User Options tab (login-as / impersonate).
 * Screenshot: Images 11–14 (batch 1)
 */
import React, { useState, useMemo } from 'react';
import { LogIn, Clock } from 'lucide-react';
import { Topbar } from '../../../components/shared/topbar';
import { ProFeatureTabs, ProTab } from '../../pro_user/components/pro-feature-tabs';
import { ActionBar } from '../../../components/shared/action-bar';
import { SearchBox } from '../../../components/ui/input';
import { NotificationBell } from '../../dashboard/components/dashboard-topbar';

// ─── Types ────────────────────────────────────────────────────────────────────

type UserRole = 'pro_user' | 'admin_staff' | 'client' | 'client_staff' | 'super_admin';

interface AppUser {
  id:         number;
  name:       string;
  email:      string;
  role:       UserRole;
  is_active:  boolean;
  client_name?: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_USERS: AppUser[] = [
  { id:1, name:'Rahul Sharma',    email:'rahul@example.com',  role:'admin_staff',  is_active:true  },
  { id:2, name:'Priya Client',    email:'priya@school.com',   role:'client',       is_active:true  },
  { id:3, name:'Anjali Staff',    email:'anjali@mguh.com',    role:'client_staff', is_active:true,  client_name:'MGU Hospital' },
  { id:4, name:'Mohan Operator',  email:'mohan@admin.com',    role:'admin_staff',  is_active:false },
  { id:5, name:'Sunita Assistant',email:'sunita@school.com',  role:'client_staff', is_active:true,  client_name:'Roshan School' },
  { id:6, name:'Admin Dev',       email:'dev@adarsh.com',     role:'super_admin',  is_active:true  },
  { id:7, name:'Pro Manager',     email:'pm@adarsh.com',      role:'pro_user',     is_active:true  },
];

const ROLE_LABELS: Record<UserRole, string> = {
  pro_user:    'Pro User',
  admin_staff: 'Operator',
  client:      'Client',
  client_staff:'Assistant',
  super_admin: 'Super Admin',
};

const ROLE_COLORS: Record<UserRole, string> = {
  pro_user:    'bg-rose-100 text-rose-700',
  admin_staff: 'bg-amber-100 text-amber-700',
  client:      'bg-emerald-100 text-emerald-700',
  client_staff:'bg-blue-100 text-blue-700',
  super_admin: 'bg-violet-100 text-violet-700',
};

const AVATAR_COLORS: Record<UserRole, string> = {
  pro_user:    'bg-rose-500',
  admin_staff: 'bg-amber-500',
  client:      'bg-emerald-600',
  client_staff:'bg-blue-500',
  super_admin: 'bg-violet-600',
};

type RoleFilter = 'all' | UserRole;

const PILLS: { key: RoleFilter; label: string }[] = [
  { key:'all',         label:'All'        },
  { key:'pro_user',    label:'Pro User'   },
  { key:'admin_staff', label:'Operator'   },
  { key:'client',      label:'Client'     },
  { key:'client_staff',label:'Assistant'  },
  { key:'super_admin', label:'Super Admin'},
];

// ─── UserOptions ──────────────────────────────────────────────────────────────

export const UserOptions: React.FC = () => {
  const [activeTab, setActiveTab]   = useState<ProTab>('user_options');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [search, setSearch]         = useState('');

  const counts = useMemo(() => {
    const c: Record<RoleFilter, number> = { all:0, pro_user:0, admin_staff:0, client:0, client_staff:0, super_admin:0 };
    MOCK_USERS.forEach(u => { c.all++; c[u.role]++; });
    return c;
  }, []);

  const filtered = useMemo(() => MOCK_USERS.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return u.name.toLowerCase().includes(q) ||
             u.email.toLowerCase().includes(q) ||
             ROLE_LABELS[u.role].toLowerCase().includes(q);
    }
    return true;
  }), [roleFilter, search]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Topbar */}
      <Topbar
        breadcrumbs={[
          { label:'Home', href:'/', isHome:true },
          { label:'User Options' },
        ]}
        navRight={<NotificationBell />}
      />

      {/* Pro Feature Tabs */}
      <ProFeatureTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Action Bar */}
      <ActionBar
        left={
          <div className="flex items-center justify-between gap-3 w-full">
            
            {/* Search Box */}
            <div className="shrink-0">
              <SearchBox
                placeholder="Search by name, email, username, or role..."
                value={search}
                onChange={setSearch}
                maxWidth="300px"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-hide">
              {PILLS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRoleFilter(key)}
                  className={[
                    'inline-flex items-center gap-[3px] h-[28px] px-[10px]',
                    'text-[11px] font-semibold rounded border transition-colors whitespace-nowrap flex-shrink-0',
                    roleFilter === key
                      ? 'bg-[#4361d8] text-white border-[#3451c7]'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-[#4361d8] hover:text-[#4361d8]',
                  ].join(' ')}
                >
                  {label}

                  <span
                    className={[
                      'inline-flex items-center justify-center min-w-[18px] h-[16px] px-1',
                      'rounded text-[9px] font-bold border',
                      roleFilter === key
                        ? 'bg-white/20 border-white/30 text-white'
                        : 'bg-gray-100 border-gray-300 text-gray-600',
                    ].join(' ')}
                  >
                    {counts[key]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        }
        // left={
        //   <>
        //   <div className="flex items-center gap-2">
        //     <SearchBox
        //       placeholder="Search by name, email, username, or role..."
        //       value={search}
        //       onChange={setSearch}
        //       maxWidth="300px"
        //     />
        //     <div className="flex items-center gap-[3px] flex-wrap">
        //       {PILLS.map(({ key, label }) => (
        //         <button
                
        //           key={key}
        //           type="button"
        //           onClick={() => setRoleFilter(key)}
        //           className={[
        //             'inline-flex items-center gap-[5px] h-[28px] px-[10px]',
        //             'text-[11px] font-semibold rounded-sm border transition-colors whitespace-nowrap',
        //             roleFilter === key
        //               ? 'bg-[#4361d8] text-white border-[#3451c7]'
        //               : 'bg-white text-gray-600 border-gray-300 hover:border-[#4361d8] hover:text-[#4361d8]',
        //           ].join(' ')}
        //         >
        //           {label}
        //           <span className={[
        //             'inline-flex items-center justify-center min-w-[18px] h-[16px] px-1',
        //             'rounded text-[9px] font-bold border',
        //             roleFilter === key
        //               ? 'bg-white/20 border-white/30 text-white'
        //               : 'bg-gray-100 border-gray-300 text-gray-600',
        //           ].join(' ')}>
        //             {counts[key]}
        //           </span>
        //         </button>
        //       ))}
        //     </div>
        //   </div>
        //   </>
        // } 
        right={
          <span className="text-[11px] text-gray-400">
            {filtered.length} user{filtered.length !== 1 ? 's' : ''}
          </span>
        }
      />

      {/* Table */}
      <div className="flex-1 min-h-0 overflow-auto bg-white border-t border-gray-200">
        {activeTab === 'user_options' ? (
          <table className="w-full text-[11px] min-w-[640px]">
            <thead className="sticky top-0 z-10">
              <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
                {['Sr no.','User','Role','Status','Options'].map((h,i) => (
                  <th key={h} className={[
                    'px-3 py-2.5 text-[10px] font-bold text-white uppercase tracking-wide',
                    i === 0 ? 'w-[56px] text-center' : 'text-left',
                  ].join(' ')}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, idx) => (
                <tr key={u.id}
                  className="border-b border-gray-100 hover:bg-indigo-50/40 transition-colors cursor-pointer">
                  <td className="px-3 py-2.5 text-center text-gray-400 font-semibold">{idx + 1}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-lg
                        text-white text-[12px] font-bold shrink-0
                        ${AVATAR_COLORS[u.role]} ${!u.is_active ? 'opacity-60' : ''}`}>
                        {u.name[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-gray-800 truncate">{u.name}</div>
                        <div className="text-[10px] text-gray-500 truncate">{u.email}</div>
                        {u.client_name && (
                          <div className="text-[9px] text-slate-400 truncate">Client: {u.client_name}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${ROLE_COLORS[u.role]}`}>
                      {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={[
                      'inline-flex items-center justify-center min-w-[64px] rounded-md',
                      'px-2 py-0.5 text-[10px] font-bold border',
                      u.is_active
                        ? 'bg-green-100 text-green-800 border-green-300'
                        : 'bg-red-100 text-red-800 border-red-300',
                    ].join(' ')}>
                      {u.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        disabled={!u.is_active}
                        className={[
                          'inline-flex items-center gap-1 h-[26px] px-2 text-[10px] font-semibold rounded border',
                          'bg-gradient-to-r from-[#4361d8] to-[#7c3aed] text-white border-[#3451c7]',
                          'transition-all',
                          !u.is_active ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 cursor-pointer',
                        ].join(' ')}
                      >
                        <LogIn size={10}/> Login As
                      </button>
                      <button
                        className="inline-flex items-center gap-1 h-[26px] px-2 text-[10px] font-semibold
                          rounded border border-gray-300 bg-white text-gray-700
                          hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <Clock size={10}/> Open History
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400">
                    <div className="text-2xl mb-2">👤</div>
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        ) : (
          /* Super Mode / Log Deletion Guard / Data Deletion Guard tabs */
          <div className="p-6">
            {activeTab === 'pro_user_log_deletion_guard' && (
              <div className="flex items-center justify-between py-4 px-5 bg-white rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4361d8] flex items-center justify-center">
                    <span className="text-white text-[16px]">👤</span>
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-gray-800">Two-Step Activity Log Deletion</div>
                    <div className="text-[11px] text-gray-500">Dual-role confirmation flow with one-time code verification.</div>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-300 rounded text-[11px] font-bold">
                    Disabled
                  </span>
                </div>
                <span className="text-[11px] text-gray-500">Super Admin requests. Pro User confirms final deletion.</span>
              </div>
            )}
            {activeTab === 'pro_user_data_deletion_guard' && (
              <div className="flex items-center justify-between py-4 px-5 bg-white rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center">
                    <span className="text-white text-[14px]">🗄</span>
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-gray-800">Permanent Filtered Data Deletion</div>
                    <div className="text-[11px] text-gray-500">Pro User can target any client and table, but every destructive action requires code + phrase confirmation.</div>
                  </div>
                </div>
                <span className="px-3 py-1 bg-red-100 text-red-700 border border-red-300 rounded text-[11px] font-bold">
                  Permanent Delete Enabled
                </span>
              </div>
            )}
            {activeTab === 'pro_user_super_mode' && (
              <div className="text-center py-12 text-gray-400 text-[12px]">Super Mode content appears here.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};