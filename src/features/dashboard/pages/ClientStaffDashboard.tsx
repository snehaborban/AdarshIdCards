/**
 * DashboardClientStaff — templates-dashboard-client_staff.html
 * Dashboard for individual client staff (assistant) members.
 * Shows: stats + My ID Cards table + Recent Activity + Quick Actions + Profile Overview
 */
import React from 'react';
import { Clock, CheckCircle, ThumbsUp, Download, Archive, Layers,
         IdCard, History, User } from 'lucide-react';
import { DashboardTopbar } from '../components/dashboard-topbar';

const StatCard: React.FC<{ icon: React.ReactNode; value: number; label: string; color: string }> = ({
  icon, value, label, color,
}) => (
  <div className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 px-4 py-3 flex-1 min-w-0">
    <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${color}`}>{icon}</div>
    <div>
      <div className="text-[18px] font-bold text-gray-800 leading-tight">{value}</div>
      <div className="text-[11px] text-gray-500">{label}</div>
    </div>
  </div>
);

export const DashboardClientStaff: React.FC = () => {
  const stats = [
    { icon: <Clock size={16} className="text-white"/>,       value: 2,  label: 'Pending Cards',    color: 'bg-amber-500'   },
    { icon: <CheckCircle size={16} className="text-white"/>, value: 1,  label: 'Verified Cards',   color: 'bg-emerald-600' },
    { icon: <ThumbsUp size={16} className="text-white"/>,    value: 0,  label: 'Approved Cards',   color: 'bg-[#4361d8]'   },
    { icon: <Download size={16} className="text-white"/>,    value: 1,  label: 'Downloaded Cards', color: 'bg-slate-600'   },
    { icon: <Archive size={16} className="text-white"/>,     value: 0,  label: 'Pool Cards',       color: 'bg-rose-500'    },
    { icon: <Layers size={16} className="text-white"/>,      value: 4,  label: 'Total ID Cards',   color: 'bg-purple-600'  },
  ];

  const myCards = [
    { type: 'Student ID', status: 'Verified',  created: '2025-01-10' },
    { type: 'Staff ID',   status: 'Pending',   created: '2025-01-15' },
    { type: 'Gate Pass',  status: 'Downloaded',created: '2025-01-05' },
  ];

  const statusColor: Record<string, string> = {
    Pending:    'bg-amber-100 text-amber-700',
    Verified:   'bg-emerald-100 text-emerald-700',
    Downloaded: 'bg-slate-100 text-slate-700',
    Approved:   'bg-blue-100 text-blue-700',
  };

  const activities = [
    { icon: <IdCard size={11}/>,     color:'bg-blue-100 text-blue-600',      text:'Your ID card was created',       time:'Recently'},
    { icon: <CheckCircle size={11}/>,color:'bg-emerald-100 text-emerald-600', text:'Card verified',                  time:'Recently'},
    { icon: <ThumbsUp size={11}/>,   color:'bg-indigo-100 text-indigo-600',   text:'Card approved for download',     time:'Recently'},
    { icon: <Download size={11}/>,   color:'bg-slate-100 text-slate-600',     text:'Card downloaded',                time:'Recently'},
  ];

  const overview = [
    { icon: <IdCard size={13}/>,      color:'bg-blue-100 text-blue-600',      label:'My ID Cards',  value:4  },
    { icon: <CheckCircle size={13}/>, color:'bg-emerald-100 text-emerald-600', label:'Active Cards', value:1  },
    { icon: <Clock size={13}/>,       color:'bg-amber-100 text-amber-600',     label:'Pending',      value:2  },
    { icon: <Download size={13}/>,    color:'bg-slate-100 text-slate-600',     label:'Downloaded',   value:1  },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <DashboardTopbar breadcrumbs={[{ label: 'Home', isHome: true }]} />

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="p-5 space-y-4">
          {/* Stats */}
          <div className="flex items-center gap-3 flex-wrap">
            {stats.map(s => <StatCard key={s.label} {...s} />)}
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
            {/* My ID Cards */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  <IdCard size={13} className="text-[#4361d8]"/> My ID Cards
                </h3>
              </div>
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed]">
                    {['Card Type','Status','Created','Action'].map(h=>(
                      <th key={h} className="px-3 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {myCards.map(r=>(
                    <tr key={r.type} className="border-b border-gray-50 hover:bg-indigo-50/30">
                      <td className="px-3 py-2.5 font-medium text-gray-700">{r.type}</td>
                      <td className="px-3 py-2.5">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${statusColor[r.status]||''}`}>{r.status}</span>
                      </td>
                      <td className="px-3 py-2.5 text-gray-500">{r.created}</td>
                      <td className="px-3 py-2.5">
                        <button className="text-[10px] font-semibold text-[#4361d8] hover:underline">View</button>
                      </td>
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

          {/* Row 2: Quick Actions + Profile Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-2.5 border-b border-gray-100">
                <h3 className="text-[12px] font-semibold text-gray-700 flex items-center gap-1.5">
                  Quick Actions
                </h3>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {[{icon:<IdCard size={13}/>,label:'View My Cards'},{icon:<User size={13}/>,label:'My Profile'},{icon:<Download size={13}/>,label:'Download Card'}].map(({icon,label})=>(
                  <a key={label} href="#"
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
                  <User size={13} className="text-[#4361d8]"/> Profile Overview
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