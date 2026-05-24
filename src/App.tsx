import { useState } from "react";

import { Dashboard } from "./features/dashboard/pages/dashboard";
import { DashboardStaff } from "./features/dashboard/pages/StaffDashboard";
import { DashboardClientAdmin } from "./features/dashboard/pages/ClientAdminDashboard";
import { DashboardClientStaff } from "./features/dashboard/pages/ClientStaffDashboard";

import { ManagePanel } from "./features/dashboard/pages/ManagePanel";
import { ManageClients } from "./features/dashboard/pages/ManageClients";
import { ManageAssistant } from "./features/dashboard/pages/ManageAssistant";

import { UserOptions } from "./features/system/pages/LoginAsUser";
import { Settings } from "./features/system/pages/Settings";
import { SystemMaintenance } from "./features/system/pages/SystemMaintenance";

import { IDCardList } from "./features/dashboard/pages/IDCardList";

import StaffPagination from "./components/tables/table-pagination";

type Route =
  | "dashboard"
  | "dash_staff"
  | "dash_client_admin"
  | "dash_client_staff"
  | "manage_panel"
  | "manage_clients"
  | "manage_assistant"
  | "manage_operator"
  | "user_options"
  | "settings"
  | "idcard_list"
  | "maintenance"
  | "idcard_group"
  | "group_settings";

const ROUTES: { key: Route; label: string; group: string }[] = [
  { key: "dashboard", label: "Dashboard", group: "Dashboards" },
  { key: "dash_staff", label: "Dashboard (Staff)", group: "Dashboards" },
  { key: "dash_client_admin", label: "Dashboard (Client Admin)", group: "Dashboards" },
  { key: "dash_client_staff", label: "Dashboard (Client Staff)", group: "Dashboards" },

  { key: "manage_panel", label: "Manage Panel", group: "Admin" },
  { key: "manage_clients", label: "Manage Clients", group: "Admin" },
  { key: "manage_assistant", label: "Manage Assistant", group: "Admin" },
  { key: "manage_operator", label: "Manage Operator", group: "Admin" },

  { key: "user_options", label: "User Options", group: "Pro Features" },

  { key: "settings", label: "Settings", group: "Account" },

  { key: "idcard_list", label: "ID Card List", group: "ID Cards" },

  { key: "maintenance", label: "Maintenance", group: "System" },
];

const GROUPS = [...new Set(ROUTES.map((r) => r.group))];

const NavBar: React.FC<{
  active: Route;
  onChange: (r: Route) => void;
}> = ({ active, onChange }) => (
  <div className="flex items-center gap-1 px-3 py-1.5 bg-[#0f172a] overflow-x-auto shrink-0 flex-wrap">
    {GROUPS.map((group) => (
      <div key={group} className="flex items-center gap-1">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider px-1 whitespace-nowrap">
          {group}:
        </span>

        {ROUTES.filter((r) => r.group === group).map((r) => (
          <button
            key={r.key}
            onClick={() => onChange(r.key)}
            className={[
              "px-2.5 py-1 text-[10px] font-semibold rounded transition-colors whitespace-nowrap",
              active === r.key
                ? "bg-[#4361d8] text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white",
            ].join(" ")}
          >
            {r.label}
          </button>
        ))}

        <div className="w-px h-4 bg-slate-700 mx-1" />
      </div>
    ))}
  </div>
);

export default function App() {
  const [route, setRoute] = useState<Route>("dash_staff");

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const totalRows = 100;

  const page: Record<Route, React.ReactNode> = {
    dashboard: <Dashboard />,

    dash_staff: <DashboardStaff />,

    dash_client_admin: <DashboardClientAdmin />,

    dash_client_staff: <DashboardClientStaff />,

    manage_panel: <ManagePanel />,

    manage_clients: (
      <ManageClients setRoute={setRoute} />
    ),

    manage_assistant: (
      <ManageAssistant role="assistant" />
    ),

    manage_operator: (
      <ManageAssistant role="operator" />
    ),

    user_options: <UserOptions />,

    settings: <Settings />,

    maintenance: <SystemMaintenance />,

    // In App.tsx — update your IDCardList usage:
    idcard_list: (
      <IDCardList
        setRoute={setRoute}
        tableName="STUDENT LIST"
        filtersByStatus={{
          // pending: {} ← always empty, no need to set
          verified: { hasClassField: true, hasSectionField: true },
          approved: { hasClassField: true, hasSectionField: true },
          download: { hasBranchField: true }, // + datetime auto
          pool: { hasBranchField: true }, // ← Pool shows All Branches only
        }} />
    ),
    idcard_group: undefined,
    group_settings: undefined
  };

  return (
    <div className="flex flex-col h-screen font-sans">

      <NavBar active={route} onChange={setRoute} />

      <div className="flex-1 min-h-0 overflow-visible bg-gray-50">
        {page[route]}
      </div>
      <div className="mt-auto p-6">
        <StaffPagination
          totalRows={totalRows}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
        />
      </div>
    </div>
  )
}