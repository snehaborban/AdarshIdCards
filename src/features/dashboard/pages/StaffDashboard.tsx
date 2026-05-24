/**
 * DashboardStaff — templates-dashboard-staff.html
 * Pro User / Admin Staff dashboard.
 * Layout: fixed top (welcome + stats) | scrollable middle (tables) | fixed bottom (quick actions)
 */
import React, { useState } from 'react';
import { Home, Clock, CheckCircle, ThumbsUp, Download,
         Layers, Users, IdCard, History, Info,
         ArrowRight, Search, Settings, Upload } from 'lucide-react';
import { DashboardTopbar } from '../components/dashboard-topbar';

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon:    React.ReactNode;
  value:   number;
  label:   string;
  color:   string;
  href?:   string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color, href = '#' }) => (
  <a href={href}
    className="flex items-center gap-3 bg-white rounded-lg border border-gray-200
      px-4 py-3 hover:shadow-sm hover:border-gray-300 transition-all cursor-pointer flex-1 min-w-0">
    <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${color}`}>
      {icon}
    </div>
    <div className="min-w-0">
      <div className="text-[18px] font-bold text-gray-800 leading-tight">{value.toLocaleString()}</div>
      <div className="text-[11px] text-gray-500 whitespace-nowrap">{label}</div>
    </div>
  </a>
);

// ─── Quick Action Bar ─────────────────────────────────────────────────────────

const QuickActions = () => (
  <div className="flex items-center gap-2 px-5 py-2 bg-white border-t border-gray-200 flex-wrap">
    {[
      { icon: <IdCard size={13}/>,   label: 'View ID Cards',    href: '#' },
      { icon: <Users size={13}/>,    label: 'Manage Clients',   href: '#' },
      { icon: <Download size={13}/>, label: 'Bulk Download',    href: '#' },
      { icon: <Upload size={13}/>,   label: 'Bulk Upload',      href: '#' },
      { icon: <Settings size={13}/>,     label: 'Settings',         href: '#' },
    ].map(({ icon, label, href }) => (
      <a key={label} href={href}
        className="inline-flex items-center gap-1.5 h-8 px-3 text-[11px] font-semibold
          bg-white border border-gray-300 rounded text-gray-700
          hover:bg-[#4361d8] hover:text-white hover:border-[#4361d8] transition-colors">
        {icon} {label}
      </a>
    ))}
  </div>
);

// ─── DashboardStaff ───────────────────────────────────────────────────────────

export const DashboardStaff: React.FC = () => {
  const [search, setSearch] = useState('');

  const stats = [
    { icon: <Clock size={16} className="text-white"/>,       value: 1240, label: 'Pending Cards',    color: 'bg-amber-500',   href: '#' },
    { icon: <CheckCircle size={16} className="text-white"/>, value: 3872, label: 'Verified Cards',   color: 'bg-emerald-600', href: '#' },
    { icon: <ThumbsUp size={16} className="text-white"/>,    value: 2104, label: 'Approved Cards',   color: 'bg-[#4361d8]',   href: '#' },
    { icon: <Download size={16} className="text-white"/>,    value: 9543, label: 'Downloaded Cards', color: 'bg-slate-600',   href: '#' },
    { icon: <Layers size={16} className="text-white"/>,      value:14759, label: 'Total ID Cards',   color: 'bg-purple-600',  href: '#' },
  ];

  const activities = [
    { icon: <Users size={12}/>,       color: 'bg-blue-100 text-blue-600',    text: 'New client "ABC School" added',       time: '2 min' },
    { icon: <CheckCircle size={12}/>, color: 'bg-emerald-100 text-emerald-600', text: '150 cards verified for MGU Hospital', time: '18 min' },
    { icon: <ThumbsUp size={12}/>,    color: 'bg-indigo-100 text-indigo-600',  text: 'Batch approved for download',         time: '1 hr' },
    { icon: <Download size={12}/>,    color: 'bg-slate-100 text-slate-600',    text: '300 ID cards downloaded by operator', time: '3 hr' },
    { icon: <Info size={12}/>,        color: 'bg-gray-100 text-gray-500',      text: 'No more recent activity',             time: '' },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Topbar */}
      <DashboardTopbar
        breadcrumbs={[{ label: 'Home', isHome: true }]}
        notificationCount={3}
      />

      {/* Dashboard content */}
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden">

        {/* Fixed top: stats */}
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200 shrink-0">
          <div className="flex items-center gap-3 flex-wrap">
            {stats.map(s => <StatCard key={s.label} {...s} />)}
          </div>
        </div>

        {/* Scrollable middle: tables */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">

            {/* Recent Client Updates */}
            <div className="bg-white rounded-lg border border-gray-200 flex flex-col min-h-0">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <Users size={13} className="text-[#4361d8]" /> Recent Client Updates
                </h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={11} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search client or table name"
                      className="h-[26px] pl-6 pr-2 text-[10px] border border-gray-200 rounded
                        text-gray-600 placeholder-gray-400 focus:outline-none focus:border-[#4361d8]"
                    />
                  </div>
                  <a href="#" className="text-[10px] font-semibold text-[#4361d8] hover:underline flex items-center gap-0.5">
                    View All <ArrowRight size={9}/>
                  </a>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
                      {['Client','Pending','Verified','Approved','Downloaded','Pool'].map(h => (
                        <th key={h} className="px-3 py-2 text-left text-[10px] font-bold
                          text-white uppercase tracking-wide first:text-left text-center first:text-left">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name:'Roshan Test School',      p:101, v:34,  a:0,  d:522, pool:0  },
                      { name:'MGU Hospital',             p:14,  v:13,  a:122,d:1518,pool:525},
                      { name:'Vivek Kumar Constructions',p:0,   v:0,   a:5,  d:48,  pool:2  },
                    ].map(row => (
                      <tr key={row.name} className="border-b border-gray-50 hover:bg-indigo-50/30 transition-colors">
                        <td className="px-3 py-2.5 font-medium text-gray-700">{row.name}</td>
                        {[row.p, row.v, row.a, row.d, row.pool].map((val, i) => (
                          <td key={i} className="px-3 py-2.5 text-center">
                            <span className={`inline-flex items-center justify-center min-w-[28px] h-5 px-1.5
                              rounded text-[10px] font-bold
                              ${val > 0 ? 'bg-indigo-100 text-indigo-700' : 'text-gray-400'}`}>
                              {val}
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <History size={13} className="text-[#4361d8]" /> Recent Activity
                </h3>
              </div>
              <div className="p-3 space-y-2">
                {activities.map((a, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${a.color}`}>
                      {a.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-gray-700 leading-snug">{a.text}</p>
                      {a.time && <p className="text-[10px] text-gray-400 mt-0.5">{a.time} ago</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fixed bottom: quick actions */}
        <QuickActions />
      </div>
    </div>
  );
};