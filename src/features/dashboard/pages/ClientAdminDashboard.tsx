/**
 * DashboardClientAdmin — templates-dashboard-client_admin.html
 * Dashboard for client admins.
 * Shows: stats + Recent ID Card Updates table + Recent Activity + Quick Actions + Org Overview
 */
import React, { useState } from 'react';
import { Clock, CheckCircle, ThumbsUp, Download, Archive,
         Layers, IdCard, Users, History, Search,
         ArrowRight, Bolt, Building } from 'lucide-react';
import { DashboardTopbar } from '../components/dashboard-topbar';

// ─── Stat Card ────────────────────────────────────────────────────────────────

const StatCard: React.FC<{ icon: React.ReactNode; value: number; label: string; color: string }> = ({
  icon, value, label, color,
}) => (
  <div className={`flex items-center gap-3 bg-white rounded-lg border border-gray-200 px-4 py-3 flex-1 min-w-0`}>
    <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${color}`}>
      {icon}
    </div>
    <div>
      <div className="text-[18px] font-bold text-gray-800 leading-tight">{value.toLocaleString()}</div>
      <div className="text-[11px] text-gray-500">{label}</div>
    </div>
  </div>
);

// ─── DashboardClientAdmin ─────────────────────────────────────────────────────

export const DashboardClientAdmin: React.FC = () => {
  const [search, setSearch] = useState('');

  const stats = [
    { icon: <Clock size={16} className="text-white"/>,       value: 101, label: 'Pending Cards',    color: 'bg-amber-500'   },
    { icon: <CheckCircle size={16} className="text-white"/>, value: 34,  label: 'Verified Cards',   color: 'bg-emerald-600' },
    { icon: <ThumbsUp size={16} className="text-white"/>,    value: 0,   label: 'Approved Cards',   color: 'bg-[#4361d8]'   },
    { icon: <Download size={16} className="text-white"/>,    value: 522, label: 'Downloaded Cards', color: 'bg-slate-600'   },
    { icon: <Archive size={16} className="text-white"/>,     value: 0,   label: 'Pool Cards',       color: 'bg-rose-500'    },
    { icon: <Layers size={16} className="text-white"/>,      value: 657, label: 'Total ID Cards',   color: 'bg-purple-600'  },
  ];

  const rows = [
    { name: 'STUDENT LIST',  p: 101, v: 34,  a: 0,   d: 522, pool: 0 },
    { name: 'STAFF LIST',    p: 0,   v: 0,   a: 0,   d: 0,   pool: 0 },
  ];

  const activities = [
    { icon: <IdCard size={11}/>,     color: 'bg-blue-100 text-blue-600',      text: 'New ID cards uploaded',          time: 'Recently' },
    { icon: <CheckCircle size={11}/>,color: 'bg-emerald-100 text-emerald-600', text: 'Cards verified',                 time: 'Recently' },
    { icon: <ThumbsUp size={11}/>,   color: 'bg-indigo-100 text-indigo-600',   text: 'Cards approved for download',    time: 'Recently' },
    { icon: <Download size={11}/>,   color: 'bg-slate-100 text-slate-600',     text: 'Downloaded batch of ID cards',   time: 'Recently' },
  ];

  const quickActions = [
    { icon: <IdCard size={13}/>, label: 'View ID Cards',    href: '#' },
    { icon: <Users size={13}/>,  label: 'Manage Assistant', href: '#' },
    { icon: <Download size={13}/>,label:'Download Cards',   href: '#' },
  ];

  const overview = [
    { icon: <Users size={13}/>,       color: 'bg-blue-100 text-blue-600',      label: 'Team Members',   value: 12  },
    { icon: <IdCard size={13}/>,      color: 'bg-emerald-100 text-emerald-600', label: 'Active ID Cards',value: 657 },
    { icon: <Clock size={13}/>,       color: 'bg-amber-100 text-amber-600',     label: 'Pending Orders', value: 101 },
    { icon: <CheckCircle size={13}/>, color: 'bg-slate-100 text-slate-600',     label: 'Completed',      value: 522 },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <DashboardTopbar
        breadcrumbs={[{ label: 'Home', isHome: true }]}
        notificationCount={2}
      />

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="p-5 space-y-4">

          {/* Stats */}
          <div className="flex items-center gap-3 flex-wrap">
            {stats.map(s => <StatCard key={s.label} {...s} />)}
          </div>

          {/* Row 1: Recent Updates + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <IdCard size={13} className="text-[#4361d8]"/> Recent ID Card Updates
                </h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={10} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"/>
                    <input value={search} onChange={e => setSearch(e.target.value)}
                      placeholder="Search group or table name"
                      className="h-[24px] pl-5 pr-2 text-[10px] border border-gray-200 rounded text-gray-600
                        placeholder-gray-400 focus:outline-none focus:border-[#4361d8]"/>
                  </div>
                  <a href="#" className="text-[10px] font-semibold text-[#4361d8] flex items-center gap-0.5">
                    View All <ArrowRight size={8}/>
                  </a>
                </div>
              </div>
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
                    {['Group','Pending','Verified','Approved','Downloaded','Pool'].map(h => (
                      <th key={h} className="px-3 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(r => (
                    <tr key={r.name} className="border-b border-gray-50 hover:bg-indigo-50/30">
                      <td className="px-3 py-2.5 font-medium text-gray-700">{r.name}</td>
                      {[r.p, r.v, r.a, r.d, r.pool].map((v,i)=>(
                        <td key={i} className="px-3 py-2.5 text-center">
                          <span className={`inline-flex items-center justify-center min-w-[26px] h-5 px-1.5
                            rounded text-[10px] font-bold
                            ${v > 0 ? 'bg-indigo-100 text-indigo-700' : 'text-gray-300'}`}>{v}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <History size={13} className="text-[#4361d8]"/> Recent Activity
                </h3>
              </div>
              <div className="p-3 space-y-2.5">
                {activities.map((a,i)=>(
                  <div key={i} className="flex items-start gap-2.5">
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${a.color}`}>{a.icon}</div>
                    <div>
                      <p className="text-[11px] text-gray-700">{a.text}</p>
                      <p className="text-[10px] text-gray-400">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Quick Actions + Org Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <Bolt size={13} className="text-[#4361d8]"/> Quick Actions
                </h3>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {quickActions.map(({icon,label,href})=>(
                  <a key={label} href={href}
                    className="inline-flex items-center gap-1.5 h-8 px-3 text-[11px] font-semibold
                      bg-white border border-gray-200 rounded text-gray-700
                      hover:bg-[#4361d8] hover:text-white hover:border-[#4361d8] transition-colors">
                    {icon} {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <Building size={13} className="text-[#4361d8]"/> Organization Overview
                </h3>
              </div>
              <div className="divide-y divide-gray-50">
                {overview.map(({icon,color,label,value})=>(
                  <div key={label} className="flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center justify-center w-7 h-7 rounded-lg ${color}`}>{icon}</div>
                      <span className="text-[11px] text-gray-600">{label}</span>
                    </div>
                    <span className="text-[13px] font-bold text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};