import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";

/*
  BitRealEstate - Single-file React component (Tailwind CSS required)

  This file is a cleaned, stable version intended to be placed at
  `src/BitRealEstateDashboard.jsx` inside a Vite/CRA React project.

  What's fixed compared to previous iterations:
  - No stray or malformed JSX tokens
  - Sidebar handles string items and grouped items (objects with title+children)
  - Objects are never rendered directly as children (avoids React invariant #31)
  - Collapsible submenu uses inline maxHeight to avoid layout overlap
  - React Router is used for navigation and pages are simple placeholders

  Important: Save this file as `.jsx` (not `.tsx`) unless you convert the project to TypeScript
*/

export default function BitRealEstateDashboard() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (key) => setExpanded((s) => ({ ...s, [key]: !s[key] }));

  const modules = [
    { title: "Dashboard", icon: "📊", items: [] },
    { title: "Settings", icon: "⚙️", items: ["Warehouses", "Users", "Notices"] },
    { title: "Task Manager", icon: "🗂️", items: ["Add Task", "Tasks List", "Tasks Report"] },
    {
      title: "CRM Management",
      icon: "🤝",
      items: ["Status Settings", "Land Acquisition", "Lead Entry", "Leads Manage", "Prospects Manage", "Opportunity Manage"],
    },
    {
      title: "HRM",
      icon: "👥",
      items: [
        "Departments",
        "Designations",
        "Employee Status",
        "Holidays",
        "Shifts",
        "Employees",
        "Leave Types",
        "Leaves",
        "Employee Movements",
        "Attendance Sheet",
        "Attendance Summary",
      ],
    },
    { title: "Payroll", icon: "💼", items: ["Salary Process", "Salary Lists", "Payroll Sheet"] },
    { title: "Project Settings", icon: "🔧", items: ["Project Types", "Project Statuses", "Projects", "Project Information", "Project Segments"] },
    { title: "Purchase Requisition", icon: "🛒", items: ["Requisition Create", "Requisition List"] },
    { title: "Purchase Settings", icon: "⚙️", items: ["Suppliers", "Units", "Brands", "Raw Product Category", "Raw Products"] },
    { title: "Purchase", icon: "🛍️", items: ["Purchase Create", "Purchase List", "Advance to Supplier"] },
    { title: "Raw Items Inventory", icon: "📦", items: [] },
    { title: "Stock Transfer", icon: "🔁", items: ["Stock Transfer Create", "Stock Transfer Lists"] },
    { title: "Product Utilize", icon: "🧰", items: ["Add Product Utilize", "Utilize List"] },
    { title: "Subcontractor Fooding Bill", icon: "🍱", items: ["Add Daily Fooding Bill", "Daily Fooding Bill List"] },
    { title: "Subcontractor Bill", icon: "🧾", items: ["Project Job/Sub Segments", "Subcontractors", "Project Job Rates(SC)", "Add Subcontractor Bill", "Subcontractor Bill List"] },
    { title: "Flat Settings", icon: "🏢", items: ["Floors", "Flats"] },
    { title: "Flats Inventory", icon: "📋", items: [] },
    { title: "Flat Sales", icon: "🏷️", items: ["Customers", "Advance from Customer", "Sales Create", "Sales Lists"] },
    { title: "Money Indent", icon: "💳", items: ["Money Indent Head", "Add Money Indent", "Money Indent List", "Adjust Advance to Employees"] },
    {
      title: "Accounts",
      icon: "🧾",
      items: [
        { title: "Account Groups", children: ["Add New", "List"] },
        { title: "Payment Modes", children: ["Add New", "List"] },
        { title: "Chart of Accounts", children: ["Add New", "List"] },
        { title: "Payment Voucher", children: ["Add New", "Pending Lists", "Approved Lists"] },
        { title: "Receipt Voucher", children: ["Add New", "Pending Lists", "Approved Lists"] },
        { title: "Contra Voucher", children: ["Add New", "Pending Lists", "Approved Lists"] },
        { title: "Journal Voucher", children: ["Add New", "Pending Lists", "Approved Lists"] },
      ],
    },
    { title: "Reports", icon: "📑", items: ["Day Book", "Cheque Register", "Receipt & Payment", "Accounts Daily Report", "Ledger", "Trial Balance", "Income Statement", "Balance Sheet"] },
  ];

  const dashboardTiles = [
    { title: "Sales", value: "0.00", color: "bg-teal-400" },
    { title: "Discount", value: "0.00", color: "bg-yellow-300" },
    { title: "VAT", value: "0.00", color: "bg-red-400" },
    { title: "Due", value: "0.00", color: "bg-yellow-300" },
    { title: "Due Collection", value: "0.00", color: "bg-green-400" },
    { title: "Expenses", value: "0.00", color: "bg-red-400" },
    { title: "Collection", value: "0.00", color: "bg-green-400" },
  ];

  const crmTiles = [
    { title: "Land Acquisition", count: 4 },
    { title: "Leads", count: 70 },
    { title: "Prospects", count: 8 },
    { title: "Opportunities", count: 4 },
    { title: "Sold", count: 3 },
  ];

  const tasks = [
    { timestamp: "10-11-2025, 02:28:03 pm", taskNo: "Task-0044", assignBy: "Liakat", employee: "Liakat", items: "nasir glass shutter received", status: "completed" },
    { timestamp: "10-11-2025, 02:25:11 pm", taskNo: "Task-0043", assignBy: "Kowshik", employee: "Kowshik", items: "podda pad", status: "completed" },
    { timestamp: "05-11-2025, 11:35:11 am", taskNo: "Task-0042", assignBy: "Admin", employee: "New Name", items: "Test", status: "pending" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex text-gray-800">
      <Sidebar modules={modules} collapsed={collapsed} setCollapsed={setCollapsed} expanded={expanded} toggleExpand={toggleExpand} />

      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<DashboardPage dashboardTiles={dashboardTiles} crmTiles={crmTiles} tasks={tasks} />} />
          <Route path="/module/:moduleName" element={<ModulePage modules={modules} />} />
          <Route path="/module/:moduleName/:group/:feature" element={<ModulePage modules={modules} />} />
          <Route path="/tile/:tileName" element={<TilePage />} />
          <Route path="/accounts/:accountName" element={<GenericPage />} />
          <Route path="/task/:taskNo" element={<TaskPage tasks={tasks} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function Sidebar({ modules, collapsed, setCollapsed, expanded, toggleExpand }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className={`flex-shrink-0 bg-gray-800 text-gray-100 ${collapsed ? "w-20" : "w-72"} transition-all duration-200`}>
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-teal-400 flex items-center justify-center text-black font-bold">BR</div>
          {!collapsed && <div className="font-semibold">BitRealEstate</div>}
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="text-sm text-gray-300 hover:text-white" title="Toggle">☰</button>
      </div>

      <div className="overflow-y-auto py-4">
        {modules.map((m) => (
          <div key={m.title}>
            {/* Parent row: clicking toggles expand/collapse */}
            <div
              onClick={() => (m.title === "Dashboard" ? navigate("/") : toggleExpand(m.title))}
              role="button"
              tabIndex={0}
              className={`px-4 py-3 flex items-center justify-between cursor-pointer border-l-4 border-transparent hover:bg-gray-700 ${expanded[m.title] ? 'bg-gray-700 border-teal-300' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className="text-lg">{m.icon}</div>
                {!collapsed && <div className="text-sm">{m.title}</div>}
              </div>

              {!collapsed && (
                <div className="flex items-center gap-3">
                  {m.items.length > 0 && <div className="text-xs">{expanded[m.title] ? '▾' : '▸'}</div>}
                  {/* quick-open icon (small) to navigate to module page if user clicks it */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/module/${encodeURIComponent(m.title)}`);
                    }}
                    className="text-xs text-gray-300 hover:text-white"
                    aria-label={`Open ${m.title}`}>
                    ⤴
                  </button>
                </div>
              )}
            </div>

            {/* Submenu - collapsible */}
            {!collapsed && m.items.length > 0 && (
              <div className="pl-12 transition-all" style={{ maxHeight: expanded[m.title] ? '480px' : '0px', overflow: expanded[m.title] ? 'auto' : 'hidden', transition: 'max-height 200ms ease' }}>
                {m.items.map((it) => {
                  // support both string items and grouped items with children
                  if (typeof it === 'string') {
                    return (
                      <NavLink
                        key={it}
                        to={`/module/${encodeURIComponent(m.title)}/${encodeURIComponent(it)}`}
                        className={({ isActive }) => `py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 px-3 rounded-md block ${isActive ? 'bg-gray-700 text-white' : ''}`}>
                        {it}
                      </NavLink>
                    );
                  }

                  // it is an object with title and children
                  const group = it; // { title, children }
                  return (
                    <div key={group.title} className="mb-2">
                      <div className="text-xs text-gray-400 px-3 py-1">{group.title}</div>
                      <div className="pl-3">
                        {Array.isArray(group.children) && group.children.map((ch) => (
                          <NavLink
                            key={ch}
                            to={`/module/${encodeURIComponent(m.title)}/${encodeURIComponent(group.title)}/${encodeURIComponent(ch)}`}
                            className={({ isActive }) => `py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 px-3 rounded-md block ${isActive ? 'bg-gray-700 text-white' : ''}`}>
                            {ch}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-700 text-xs text-gray-400">© 2025 BitRealEstate</div>
    </aside>
  );
}

function DashboardPage({ dashboardTiles, crmTiles, tasks }) {
  const navigate = useNavigate();

  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <div className="text-sm text-gray-500">Overview</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">Today</div>
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">A</div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {dashboardTiles.map((t) => (
          <div key={t.title} role="button" tabIndex={0} onClick={() => navigate(`/tile/${encodeURIComponent(t.title)}`)} className="bg-white p-4 rounded shadow flex items-center gap-4 cursor-pointer hover:shadow-md">
            <div className={`p-3 rounded-md text-white ${t.color}`}>{/* icon */}</div>
            <div>
              <div className="text-sm text-gray-500">{t.title}</div>
              <div className="text-lg font-semibold">{t.value}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-medium mb-3">Cash & Cash Equivalents</h3>
        <div className="flex gap-4">
          {[{ label: 'Head Office Cash', value: '0.00' }, { label: 'Petty Cash', value: '0.00' }, { label: 'Southeast Bank PLC', value: '0.00' }].map((c) => (
            <div key={c.label} role="button" tabIndex={0} onClick={() => navigate(`/accounts/${encodeURIComponent(c.label)}`)} className="flex-1 border rounded p-3 cursor-pointer hover:bg-gray-50">
              {c.label}
              <br />
              <strong>{c.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-medium mb-3">CRM Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {crmTiles.map((c) => (
            <div key={c.title} role="button" tabIndex={0} onClick={() => navigate(`/module/${encodeURIComponent('CRM Management')}/${encodeURIComponent(c.title)}`)} className="p-4 rounded shadow-sm bg-gradient-to-br from-teal-200 to-white cursor-pointer hover:shadow-md">
              <div className="text-sm">{c.title}</div>
              <div className="text-xl font-bold">{c.count}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded shadow p-4">
        <h3 className="font-medium mb-3">Task Information</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
            
              <tr className="text-left text-sm text-gray-600 border-b">
                <th className="p-2">Timestamp</th>
                <th className="p-2">Task No.</th>
                <th className="p-2">Assign By</th>
                <th className="p-2">Employee</th>
                <th className="p-2">Task Items</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-2 text-sm">{t.timestamp}</td>
                  <td className="p-2 text-sm">{t.taskNo}</td>
                  <td className="p-2 text-sm">{t.assignBy}</td>
                  <td className="p-2 text-sm">{t.employee}</td>
                  <td className="p-2 text-sm">{t.items} <span className={`ml-2 inline-block px-2 py-1 text-xs rounded ${t.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{t.status}</span></td>
                  <td className="p-2 text-sm">
                    <button onClick={() => navigate(`/task/${encodeURIComponent(t.taskNo)}`)} className="px-3 py-1 bg-teal-500 text-white rounded">i</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ModulePage({ modules }) {
  const location = useLocation();
  const params = useParams();

  // determine module / group / feature from params or path
  const moduleName = params.moduleName ? decodeURIComponent(params.moduleName) : '';
  const pathParts = location.pathname.split('/').filter(Boolean); // ['module', moduleName, ...]
  const groupFromPath = pathParts[2] ? decodeURIComponent(pathParts[2]) : '';
  const featureFromPath = pathParts[3] ? decodeURIComponent(pathParts[3]) : '';

  const decodedModule = moduleName || (pathParts[1] ? decodeURIComponent(pathParts[1]) : '');
  const decodedGroup = params.group ? decodeURIComponent(params.group) : groupFromPath;
  const decodedFeature = params.feature ? decodeURIComponent(params.feature) : (params.featureName ? decodeURIComponent(params.featureName) : featureFromPath);

  const mod = modules.find((m) => m.title === decodedModule) || { title: decodedModule, items: [] };

  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{decodedModule || 'Module'}</h2>
        {decodedGroup && <div className="text-sm text-gray-600">Group: {decodedGroup}</div>}
      </header>

      <div className="bg-white rounded shadow p-4">
        <h4 className="font-medium mb-2">Module Features</h4>

        {/* If this module has grouped items (objects), render groups and children */}
        <div className="text-sm text-gray-700">
          {mod.items && mod.items.length ? (
            mod.items.map((it) => {
              if (typeof it === 'string') {
                return (
                  <div key={it} className="py-1">{it}</div>
                );
              }

              // it is an object with title and children
              const group = it;
              return (
                <div key={group.title} className="mb-3">
                  <div className="font-semibold">{group.title}</div>
                  <ul className="list-disc pl-6">
                    {Array.isArray(group.children) && group.children.map((ch) => (
                      <li key={ch}>{ch}</li>
                    ))}
                  </ul>
                </div>
              );
            })
          ) : (
            <div>No features found</div>
          )}

          <div className="mt-4 text-xs text-gray-500">(Replace these with real pages/components for each feature when integrating.)</div>
        </div>
      </div>
    </div>
  );
}

function TilePage() {
  const { tileName } = useParams();
  const decoded = tileName ? decodeURIComponent(tileName) : '';
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">{decoded}</h2>
      <div className="bg-white rounded shadow p-4">This is a placeholder page for the tile <strong>{decoded}</strong>.</div>
    </div>
  );
}

function TaskPage({ tasks }) {
  const { taskNo } = useParams();
  const decoded = taskNo ? decodeURIComponent(taskNo) : '';
  const t = tasks.find((x) => x.taskNo === decoded) || null;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Task {decoded}</h2>
      <div className="bg-white rounded shadow p-4">
        {t ? (
          <div>
            <div><strong>Assigned By:</strong> {t.assignBy}</div>
            <div><strong>Employee:</strong> {t.employee}</div>
            <div><strong>Items:</strong> {t.items}</div>
            <div><strong>Status:</strong> {t.status}</div>
          </div>
        ) : (
          <div>Task not found.</div>
        )}
      </div>
    </div>
  );
}

function GenericPage() {
  const { accountName } = useParams();
  const decoded = accountName ? decodeURIComponent(accountName) : '';
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">{decoded}</h2>
      <div className="bg-white rounded shadow p-4">Placeholder for {decoded} (accounts)</div>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Page not found</h2>
      <div className="bg-white rounded shadow p-4">The page you requested does not exist.</div>
    </div>
  );
}

