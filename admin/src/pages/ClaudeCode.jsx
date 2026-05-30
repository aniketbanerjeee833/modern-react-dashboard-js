import { useState, useEffect, useRef, createContext, useContext, useCallback } from "react";

// ─── Icons (Lucide React) ───────────────────────────────────────────────────
import {
  LayoutDashboard, Users, Package, ShoppingCart, BarChart2, FileText,
  Settings, Bell, Search, ChevronDown, ChevronRight, Menu, X, Sun, Moon,
  TrendingUp, TrendingDown, DollarSign, Activity, ArrowUpRight, MoreHorizontal,
  Edit, Trash2, Eye, Plus, Download, Upload, Filter, Check, AlertCircle,
  CheckCircle2, XCircle, Clock, Star, Zap, Shield, Globe, Mail, Lock,
  ChevronLeft, ChevronUp, LogOut, User, CreditCard, HelpCircle, Layers,
  Home, Command, Inbox, ArrowRight, RefreshCw, Grid, List, Calendar,
  Sliders, Bookmark, ExternalLink, Copy, ToggleLeft, Image, FileUp,
  ChevronLast, ChevronFirst, Columns, AlertTriangle, Info, Percent,
  PieChart, LineChart, AreaChart, Hash, Loader2
} from "lucide-react";

import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart as RechartsPie,
  Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── Theme Context ───────────────────────────────────────────────────────────
const ThemeContext = createContext({ dark: false, toggle: () => {} });
const useTheme = () => useContext(ThemeContext);

// ─── App Context ─────────────────────────────────────────────────────────────
const AppContext = createContext({});
const useApp = () => useContext(AppContext);

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_USERS = Array.from({ length: 48 }, (_, i) => ({
  id: `USR-${String(i + 1001).padStart(4, "0")}`,
  name: ["Alex Morgan", "Jordan Chen", "Sam Rivera", "Taylor Kim", "Casey Walsh",
    "Morgan Lee", "Drew Patel", "Quinn Davis", "Blake Turner", "Avery Scott",
    "Riley Brooks", "Sage Mitchell", "Phoenix Hart", "Rowan Clarke", "Cameron Ellis"][i % 15],
  email: `user${i + 1}@acme.io`,
  role: ["Admin", "Editor", "Viewer", "Manager", "Developer"][i % 5],
  status: ["Active", "Active", "Active", "Inactive", "Pending"][i % 5],
  plan: ["Enterprise", "Pro", "Starter", "Free"][i % 4],
  joined: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    .toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
  revenue: `$${(Math.random() * 9000 + 1000).toFixed(2)}`,
  avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${i}&backgroundColor=6366f1,8b5cf6,06b6d4,10b981,f59e0b&fontFamily=Arial`
}));

const MOCK_PRODUCTS = Array.from({ length: 24 }, (_, i) => ({
  id: `PRD-${String(i + 2001).padStart(4, "0")}`,
  name: ["Analytics Suite", "DataVault Pro", "CloudSync", "SecureAuth", "FlowEngine",
    "MetricsX", "PipelineHub", "APIForge", "StreamBase", "QueryMaster"][i % 10],
  category: ["Analytics", "Storage", "Integration", "Security", "Automation"][i % 5],
  price: `$${(Math.random() * 499 + 9).toFixed(2)}/mo`,
  stock: Math.floor(Math.random() * 1000) + 10,
  status: ["Active", "Active", "Draft", "Archived"][i % 4],
  sales: Math.floor(Math.random() * 5000) + 100,
}));

const REVENUE_DATA = [
  { month: "Jan", revenue: 42000, expenses: 28000, profit: 14000 },
  { month: "Feb", revenue: 53000, expenses: 31000, profit: 22000 },
  { month: "Mar", revenue: 48000, expenses: 29000, profit: 19000 },
  { month: "Apr", revenue: 67000, expenses: 35000, profit: 32000 },
  { month: "May", revenue: 72000, expenses: 38000, profit: 34000 },
  { month: "Jun", revenue: 81000, expenses: 42000, profit: 39000 },
  { month: "Jul", revenue: 94000, expenses: 47000, profit: 47000 },
  { month: "Aug", revenue: 87000, expenses: 44000, profit: 43000 },
  { month: "Sep", revenue: 103000, expenses: 51000, profit: 52000 },
  { month: "Oct", revenue: 118000, expenses: 58000, profit: 60000 },
  { month: "Nov", revenue: 127000, expenses: 62000, profit: 65000 },
  { month: "Dec", revenue: 149000, expenses: 71000, profit: 78000 },
];

const USER_GROWTH = [
  { month: "Jan", users: 1200, active: 980 },
  { month: "Feb", users: 1580, active: 1240 },
  { month: "Mar", users: 1920, active: 1560 },
  { month: "Apr", users: 2340, active: 1890 },
  { month: "May", users: 2780, active: 2210 },
  { month: "Jun", users: 3240, active: 2640 },
  { month: "Jul", users: 3890, active: 3120 },
  { month: "Aug", users: 4450, active: 3670 },
  { month: "Sep", users: 5120, active: 4280 },
  { month: "Oct", users: 5890, active: 4970 },
  { month: "Nov", users: 6540, active: 5560 },
  { month: "Dec", users: 7320, active: 6280 },
];

const PIE_DATA = [
  { name: "Enterprise", value: 38, color: "#6366f1" },
  { name: "Pro", value: 29, color: "#8b5cf6" },
  { name: "Starter", value: 21, color: "#06b6d4" },
  { name: "Free", value: 12, color: "#10b981" },
];

const RECENT_ORDERS = [
  { id: "ORD-8841", customer: "Alex Morgan", product: "Enterprise Suite", amount: "$2,400", status: "Completed", date: "2 min ago" },
  { id: "ORD-8840", customer: "Jordan Chen", product: "DataVault Pro", amount: "$899", status: "Processing", date: "18 min ago" },
  { id: "ORD-8839", customer: "Sam Rivera", product: "CloudSync", amount: "$299", status: "Completed", date: "1h ago" },
  { id: "ORD-8838", customer: "Taylor Kim", product: "SecureAuth", amount: "$599", status: "Pending", date: "3h ago" },
  { id: "ORD-8837", customer: "Casey Walsh", product: "FlowEngine", amount: "$149", status: "Cancelled", date: "5h ago" },
];

const ACTIVITIES = [
  { icon: Users, color: "orange", text: "3 new users registered", time: "5m ago" },
  { icon: ShoppingCart, color: "red", text: "New order #ORD-8841 placed", time: "12m ago" },
  { icon: TrendingUp, color: "emerald", text: "Revenue target 78% achieved", time: "1h ago" },
  { icon: AlertCircle, color: "amber", text: "Server usage at 87% capacity", time: "2h ago" },
  { icon: Shield, color: "orange", text: "Security scan completed", time: "3h ago" },
  { icon: CheckCircle2, color: "emerald", text: "Database backup successful", time: "4h ago" },
];

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
  {
    id: "users", label: "Users", icon: Users, badge: "12",
    children: [
      { id: "users-list", label: "All Users", icon: List },
      { id: "users-roles", label: "Roles & Permissions", icon: Shield },
    ]
  },
  { id: "products", label: "Products", icon: Package, badge: null },
  { id: "orders", label: "Orders", icon: ShoppingCart, badge: "3" },
  { id: "analytics", label: "Analytics", icon: BarChart2, badge: null },
  { id: "forms", label: "Forms", icon: FileText, badge: null },
  { id: "settings", label: "Settings", icon: Settings, badge: null },
];

// ─── Utility Functions ────────────────────────────────────────────────────────
const cn = (...classes) => classes.filter(Boolean).join(" ");

const formatCurrency = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

// ─── Status Badge Component ───────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Inactive: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    Pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Draft: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    Archived: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };
  const dot = {
    Active: "bg-emerald-500", Completed: "bg-emerald-500", Processing: "bg-blue-500",
    Pending: "bg-amber-500", Inactive: "bg-gray-400", Cancelled: "bg-red-500",
    Draft: "bg-gray-400", Archived: "bg-red-500",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium", map[status] || map.Inactive)}>
      <span className={cn("w-1.5 h-1.5 rounded-full", dot[status] || "bg-gray-400")} />
      {status}
    </span>
  );
};

// ─── Modal Component ──────────────────────────────────────────────────────────
const Modal = ({ open, onClose, title, children }) => {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-200 dark:border-gray-700 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// ─── Confirm Dialog ───────────────────────────────────────────────────────────
const ConfirmDialog = ({ open, onClose, onConfirm, title, description, danger = false }) => (
  <Modal open={open} onClose={onClose} title={title}>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">{description}</p>
    <div className="flex items-center gap-3 justify-end">
      <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancel</button>
      <button onClick={() => { onConfirm(); onClose(); }} className={cn("px-4 py-2 text-sm rounded-lg font-medium transition-colors", danger ? "bg-red-600 hover:bg-red-700 text-white" : "bg-orange-600 hover:bg-orange-700 text-white")}>
        {danger ? "Delete" : "Confirm"}
      </button>
    </div>
  </Modal>
);

// ─── Loading Skeleton ─────────────────────────────────────────────────────────
const Skeleton = ({ className }) => (
  <div className={cn("animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg", className)} />
);

// ─── Empty State ──────────────────────────────────────────────────────────────
const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mb-4">
      <Icon size={28} className="text-orange-500" />
    </div>
    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mb-6">{description}</p>
    {action}
  </div>
);

// ─── Toast ────────────────────────────────────────────────────────────────────
const Toast = ({ toasts, removeToast }) => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
    {toasts.map(t => (
      <div key={t.id} className={cn("flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium min-w-[280px] animate-in slide-in-from-bottom-2",
        t.type === "success" ? "bg-emerald-600 border-emerald-700 text-white" :
        t.type === "error" ? "bg-red-600 border-red-700 text-white" :
        "bg-gray-900 border-gray-700 text-white dark:bg-white dark:border-gray-200 dark:text-gray-900")}>
        {t.type === "success" ? <CheckCircle2 size={16} /> : t.type === "error" ? <XCircle size={16} /> : <Info size={16} />}
        {t.message}
        <button onClick={() => removeToast(t.id)} className="ml-auto opacity-70 hover:opacity-100"><X size={14} /></button>
      </div>
    ))}
  </div>
);

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const Sidebar = ({ collapsed, setCollapsed, activePage, setActivePage, mobileOpen, setMobileOpen }) => {
  const { dark } = useTheme();
  const [expandedItems, setExpandedItems] = useState(["users"]);
  const [hoveredItem, setHoveredItem] = useState(null);

  const toggleExpand = (id) => {
    setExpandedItems(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const SidebarItem = ({ item, depth = 0 }) => {
    const isActive = activePage === item.id;
    const isExpanded = expandedItems.includes(item.id);
    const hasChildren = item.children?.length > 0;
    const isHovered = hoveredItem === item.id;

    return (
      <div>
        <div
          className="relative"
          onMouseEnter={() => setHoveredItem(item.id)}
          onMouseLeave={() => setHoveredItem(null)}
        >
          {isActive && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-orange-500 rounded-full" />
          )}
          <button
            onClick={() => {
              if (hasChildren) {
                toggleExpand(item.id);
                if (!collapsed) return;
              }
              setActivePage(item.id);
              setMobileOpen(false);
            }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 group relative",
              depth > 0 ? "ml-4 w-[calc(100%-1rem)]" : "",
              isActive
                ? "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 font-medium"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-white"
            )}
          >
            <item.icon size={18} className={cn("shrink-0 transition-colors", isActive ? "text-orange-500" : "")} />
            {!collapsed && (
              <>
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.badge && (
                  <span className={cn("text-xs font-semibold px-1.5 py-0.5 rounded-full",
                    isActive ? "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400" : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}>
                    {item.badge}
                  </span>
                )}
                {hasChildren && (
                  <ChevronRight size={14} className={cn("transition-transform duration-200", isExpanded ? "rotate-90" : "")} />
                )}
              </>
            )}
            {collapsed && item.badge && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </button>

          {/* Tooltip when collapsed */}
          {collapsed && isHovered && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 pointer-events-none">
              <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
                {item.label}
                {item.badge && <span className="ml-2 bg-orange-500 text-white px-1.5 rounded-full">{item.badge}</span>}
              </div>
            </div>
          )}
        </div>

        {/* Children */}
        {hasChildren && isExpanded && !collapsed && (
          <div className="mt-1 ml-3 pl-3 border-l border-gray-200 dark:border-gray-700/50 space-y-0.5">
            {item.children.map(child => (
              <button
                key={child.id}
                onClick={() => { setActivePage(child.id); setMobileOpen(false); }}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all",
                  activePage === child.id
                    ? "text-orange-600 dark:text-orange-400 font-medium bg-orange-50/50 dark:bg-orange-500/10"
                    : "text-gray-500 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/40"
                )}
              >
                <child.icon size={15} className="shrink-0" />
                {child.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-gray-100 dark:border-gray-800", collapsed ? "justify-center px-2" : "")}>
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-sm shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <span className="font-bold text-gray-900 dark:text-white text-sm tracking-tight">Nexus</span>
            <span className="font-bold text-orange-500 text-sm tracking-tight">OS</span>
            <div className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">Admin Console</div>
          </div>
        )}
      </div>

      {/* Collapse button - desktop only */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex absolute -right-3 top-16 w-6 h-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full items-center justify-center shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5 scrollbar-thin">
        {NAV_ITEMS.map(item => <SidebarItem key={item.id} item={item} />)}
      </nav>

      {/* Bottom: User profile */}
      <div className={cn("border-t border-gray-100 dark:border-gray-800 p-3", collapsed ? "flex justify-center" : "")}>
        <div className={cn("flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/60 cursor-pointer transition-colors group", collapsed ? "justify-center" : "")}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            AJ
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Alex Johnson</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 truncate">alex@nexos.io</p>
            </div>
          )}
          {!collapsed && <MoreHorizontal size={15} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-2xl">
            <div className="absolute top-4 right-4">
              <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className={cn(
        "hidden lg:flex flex-col fixed left-0 top-0 bottom-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 z-30",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}>
        {sidebarContent}
      </div>
    </>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = ({ activePage, collapsed, setMobileOpen, addToast }) => {
  const { dark, toggle } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [search, setSearch] = useState("");
  const notifRef = useRef(null);
  const userRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const breadcrumb = activePage.replace(/-/g, " → ").replace(/\b\w/g, c => c.toUpperCase());

  const notifications = [
    { icon: Users, color: "orange", title: "New user registered", desc: "Jordan Chen joined 5 min ago", time: "5m" },
    { icon: ShoppingCart, color: "red", title: "Order #8841 placed", desc: "$2,400 from Enterprise plan", time: "12m" },
    { icon: AlertCircle, color: "amber", title: "Usage alert", desc: "API calls at 89% of quota", time: "1h" },
    { icon: CheckCircle2, color: "emerald", title: "Deployment complete", desc: "v2.4.1 deployed successfully", time: "2h" },
  ];

  return (
    <header className="h-14 flex items-center justify-between px-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <Menu size={18} className="text-gray-600 dark:text-gray-400" />
        </button>
        <div className="hidden sm:flex items-center gap-1.5 text-sm">
          <span className="text-gray-400 dark:text-gray-600">Pages</span>
          <ChevronRight size={14} className="text-gray-300 dark:text-gray-700" />
          <span className="text-gray-900 dark:text-white font-medium">{breadcrumb}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search anything…"
            className="w-56 pl-9 pr-4 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-orange-300 dark:focus:border-orange-600 rounded-lg outline-none text-gray-900 dark:text-white placeholder-gray-400 transition-all focus:w-72"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
        </div>

        {/* Theme toggle */}
        <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
            <Bell size={17} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
                <button className="text-xs text-orange-600 dark:text-orange-400 font-medium hover:text-orange-700">Mark all read</button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((n, i) => (
                  <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors border-b border-gray-50 dark:border-gray-800/50 last:border-0">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      n.color === "orange" ? "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400" :
                      n.color === "red" ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400" :
                      n.color === "amber" ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" :
                      "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"}`}>
                      <n.icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{n.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{n.desc}</p>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div ref={userRef} className="relative">
          <button onClick={() => setUserOpen(!userOpen)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold">AJ</div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>
          {userOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Alex Johnson</p>
                <p className="text-xs text-gray-500 dark:text-gray-500">alex@nexos.io</p>
              </div>
              {[
                { icon: User, label: "Profile" }, { icon: CreditCard, label: "Billing" },
                { icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Help" }
              ].map(({ icon: Icon, label }) => (
                <button key={label} onClick={() => { setUserOpen(false); addToast({ message: `Navigating to ${label}`, type: "info" }); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <Icon size={15} className="text-gray-400" /> {label}
                </button>
              ))}
              <div className="border-t border-gray-100 dark:border-gray-800">
                <button onClick={() => addToast({ message: "Signed out successfully", type: "success" })}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, change, changeType, icon: Icon, color }) => {
  const colors = {
    orange: { bg: "bg-orange-50 dark:bg-orange-900/20", icon: "text-orange-600 dark:text-orange-400", ring: "ring-orange-100 dark:ring-orange-900/30" },
    red: { bg: "bg-red-50 dark:bg-red-900/20", icon: "text-red-600 dark:text-red-400", ring: "ring-red-100 dark:ring-red-900/30" },
    emerald: { bg: "bg-emerald-50 dark:bg-emerald-900/20", icon: "text-emerald-600 dark:text-emerald-400", ring: "ring-emerald-100 dark:ring-emerald-900/30" },
    amber: { bg: "bg-amber-50 dark:bg-amber-900/20", icon: "text-amber-600 dark:text-amber-400", ring: "ring-amber-100 dark:ring-amber-900/30" },
  };
  const c = colors[color] || colors.orange;
  const up = changeType === "up";

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:shadow-md group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{value}</p>
        </div>
        <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center ring-1", c.bg, c.ring)}>
          <Icon size={20} className={c.icon} />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {up ? <TrendingUp size={13} className="text-emerald-500" /> : <TrendingDown size={13} className="text-red-500" />}
        <span className={cn("text-xs font-semibold", up ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}>
          {change}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
      </div>
    </div>
  );
};

// ─── Dashboard Page ───────────────────────────────────────────────────────────
const DashboardPage = ({ addToast }) => {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-xs">
        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</p>
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-gray-500 dark:text-gray-400">{entry.name}:</span>
            <span className="font-medium text-gray-900 dark:text-white">{typeof entry.value === "number" && entry.value > 999 ? formatCurrency(entry.value) : entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  };

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32" />)}
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <Skeleton className="h-80 lg:col-span-2" />
        <Skeleton className="h-80" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Welcome back, Alex. Here's what's happening.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => addToast({ message: "Data refreshed", type: "success" })}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <RefreshCw size={14} /> Refresh
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm bg-orange-600 hover:bg-orange-700 text-white rounded-xl transition-colors font-medium">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="$1.24M" change="+18.2%" changeType="up" icon={DollarSign} color="orange" />
        <StatCard title="Total Users" value="7,320" change="+12.8%" changeType="up" icon={Users} color="red" />
        <StatCard title="Orders" value="3,841" change="+8.4%" changeType="up" icon={ShoppingCart} color="emerald" />
        <StatCard title="Active Products" value="248" change="-2.1%" changeType="down" icon={Package} color="amber" />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
              <p className="text-xs text-gray-400 mt-0.5">Monthly revenue vs expenses</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-gray-500"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 block" />Revenue</span>
              <span className="flex items-center gap-1.5 text-gray-500"><span className="w-2.5 h-2.5 rounded-full bg-red-400 block" />Profit</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "currentColor" }} className="text-gray-400" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "currentColor" }} className="text-gray-400" axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" dot={false} />
              <Area type="monotone" dataKey="profit" name="Profit" stroke="#8b5cf6" strokeWidth={2} fill="url(#profGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Plan Distribution</h3>
            <p className="text-xs text-gray-400 mt-0.5">Active subscriptions by tier</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <RechartsPie>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {PIE_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, ""]} />
            </RechartsPie>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {PIE_DATA.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Growth + Bottom row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* User Growth */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">User Growth</h3>
              <p className="text-xs text-gray-400 mt-0.5">Total vs active users</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={USER_GROWTH} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="users" name="Total" fill="#6366f1" radius={[3, 3, 0, 0]} />
              <Bar dataKey="active" name="Active" fill="#c7d2fe" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {ACTIVITIES.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                  a.color === "orange" ? "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400" :
                  a.color === "red" ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400" :
                  a.color === "amber" ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" :
                  "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400")}>
                  <a.icon size={13} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-snug">{a.text}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
            <p className="text-xs text-gray-400 mt-0.5">Latest transactions</p>
          </div>
          <button className="text-xs text-orange-600 dark:text-orange-400 font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight size={13} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {["Order", "Customer", "Product", "Amount", "Status", "Time"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_ORDERS.map(order => (
                <tr key={order.id} className="border-b border-gray-50 dark:border-gray-800/50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-3.5 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold">{order.id}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-900 dark:text-white font-medium">{order.customer}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 dark:text-gray-400">{order.product}</td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-gray-900 dark:text-white">{order.amount}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={order.status} /></td>
                  <td className="px-5 py-3.5 text-xs text-gray-400">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── Data Table Page ──────────────────────────────────────────────────────────
const DataTablePage = ({ data, type, addToast }) => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [sortCol, setSortCol] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const [perPage] = useState(8);
  const [editModal, setEditModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [loading, setLoading] = useState(false);

  const columns = type === "users"
    ? ["id", "name", "email", "role", "status", "plan", "joined"]
    : ["id", "name", "category", "price", "stock", "status", "sales"];

  const filtered = data.filter(row =>
    Object.values(row).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortCol] || "", bv = b[sortCol] || "";
    return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });

  const paginated = sorted.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(sorted.length / perPage);
  const allSelected = paginated.length > 0 && paginated.every(r => selected.includes(r.id));

  const toggleSort = (col) => { setSortCol(col); setSortDir(prev => sortCol === col && prev === "asc" ? "desc" : "asc"); };
  const toggleAll = () => setSelected(allSelected ? selected.filter(id => !paginated.find(r => r.id === id)) : [...new Set([...selected, ...paginated.map(r => r.id)])]);
  const toggleRow = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const handleBulkDelete = () => {
    setLoading(true);
    setTimeout(() => { setSelected([]); setLoading(false); addToast({ message: `${selected.length} records deleted`, type: "success" }); }, 800);
  };

  const SortIcon = ({ col }) => (
    <span className="ml-1 inline-flex flex-col gap-0.5">
      <ChevronUp size={10} className={cn(sortCol === col && sortDir === "asc" ? "text-orange-500" : "text-gray-300 dark:text-gray-600")} />
      <ChevronDown size={10} className={cn(sortCol === col && sortDir === "desc" ? "text-orange-500" : "text-gray-300 dark:text-gray-600")} />
    </span>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{type}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{filtered.length} total records</p>
        </div>
        <button onClick={() => addToast({ message: `New ${type.slice(0, -1)} created`, type: "success" })}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus size={15} /> Add {type.slice(0, -1)}
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search records..." className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-orange-400 text-gray-900 dark:text-white placeholder-gray-400" />
            </div>
            <button className="p-2 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Filter size={15} />
            </button>
          </div>
          {selected.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">{selected.length} selected</span>
              <button onClick={handleBulkDelete} disabled={loading}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs rounded-lg font-medium transition-colors disabled:opacity-50">
                {loading ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />} Delete
              </button>
              <button onClick={() => addToast({ message: "Exported selected records", type: "success" })}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-lg font-medium transition-colors">
                <Download size={12} /> Export
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {paginated.length === 0 ? (
            <EmptyState icon={Search} title="No results found" description="Try adjusting your search terms or clearing the filter." action={<button onClick={() => setSearch("")} className="px-4 py-2 text-sm bg-orange-600 text-white rounded-xl">Clear search</button>} />
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <th className="w-12 px-4 py-3">
                    <input type="checkbox" checked={allSelected} onChange={toggleAll} className="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                  </th>
                  {columns.map(col => (
                    <th key={col} onClick={() => toggleSort(col)}
                      className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 whitespace-nowrap select-none">
                      <span className="flex items-center gap-1">{col.replace(/([A-Z])/g, " $1").trim()} <SortIcon col={col} /></span>
                    </th>
                  ))}
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(row => (
                  <tr key={row.id} className={cn("border-b border-gray-50 dark:border-gray-800/50 last:border-0 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/30", selected.includes(row.id) ? "bg-orange-50/50 dark:bg-orange-900/10" : "")}>
                    <td className="px-4 py-3.5">
                      <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                    </td>
                    {columns.map(col => (
                      <td key={col} className="px-4 py-3.5 text-sm whitespace-nowrap">
                        {col === "id" ? (
                          <span className="font-mono text-xs text-orange-600 dark:text-orange-400 font-semibold">{row[col]}</span>
                        ) : col === "status" ? (
                          <StatusBadge status={row[col]} />
                        ) : col === "name" ? (
                          <span className="font-medium text-gray-900 dark:text-white">{row[col]}</span>
                        ) : col === "email" ? (
                          <span className="text-gray-500 dark:text-gray-400">{row[col]}</span>
                        ) : col === "role" || col === "plan" || col === "category" ? (
                          <span className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium">{row[col]}</span>
                        ) : (
                          <span className="text-gray-600 dark:text-gray-400">{row[col]}</span>
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => addToast({ message: `Viewing ${row.name}`, type: "info" })} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"><Eye size={14} /></button>
                        <button onClick={() => setEditModal(row)} className="p-1.5 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 text-gray-400 hover:text-orange-600 transition-colors"><Edit size={14} /></button>
                        <button onClick={() => setDeleteModal(row)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-500">
              Showing {((page - 1) * perPage) + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(1)} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-gray-500 transition-colors"><ChevronFirst size={15} /></button>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-gray-500 transition-colors"><ChevronLeft size={15} /></button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const n = Math.min(Math.max(page - 2, 1), Math.max(totalPages - 4, 1)) + i;
                return (
                  <button key={n} onClick={() => setPage(n)}
                    className={cn("w-7 h-7 rounded-lg text-xs font-medium transition-colors", page === n ? "bg-orange-600 text-white" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800")}>
                    {n}
                  </button>
                );
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-gray-500 transition-colors"><ChevronRight size={15} /></button>
              <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-gray-500 transition-colors"><ChevronLast size={15} /></button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal open={!!editModal} onClose={() => setEditModal(null)} title={`Edit ${editModal?.name}`}>
        <div className="space-y-4">
          {editModal && Object.entries(editModal).slice(0, 4).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{key}</label>
              <input defaultValue={val} className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-orange-400" />
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <button onClick={() => { setEditModal(null); addToast({ message: "Changes saved", type: "success" }); }}
              className="flex-1 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-medium transition-colors">Save changes</button>
            <button onClick={() => setEditModal(null)} className="flex-1 py-2 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">Cancel</button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog open={!!deleteModal} onClose={() => setDeleteModal(null)} onConfirm={() => { addToast({ message: `${deleteModal?.name} deleted`, type: "error" }); setDeleteModal(null); }}
        title="Delete record" description={`Are you sure you want to delete "${deleteModal?.name}"? This action cannot be undone.`} danger />
    </div>
  );
};

// ─── Forms Page ───────────────────────────────────────────────────────────────
const FormsPage = ({ addToast }) => {
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", bio: "", role: "", plan: "", tags: [],
    notifications: true, newsletter: false, theme: "light", file: null,
    dob: "", agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roles = ["Admin", "Editor", "Developer", "Manager", "Viewer"];
  const plans = ["Free", "Starter", "Pro", "Enterprise"];
  const tagOptions = ["React", "TypeScript", "Node.js", "Python", "GraphQL", "AWS"];

  const validate = () => {
    const e = {};
    if (!formData.name) e.name = "Full name is required";
    else if (formData.name.length < 2) e.name = "Name must be at least 2 characters";
    if (!formData.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 8) e.password = "Password must be 8+ characters";
    if (!formData.role) e.role = "Please select a role";
    if (!formData.agreeTerms) e.agreeTerms = "You must accept the terms";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setLoading(true);
      setTimeout(() => { setLoading(false); addToast({ message: "Profile created successfully!", type: "success" }); }, 1200);
    } else {
      addToast({ message: "Please fix the errors below", type: "error" });
    }
  };

  const set = (key, val) => { setFormData(prev => ({ ...prev, [key]: val })); if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined })); };

  const toggleTag = (tag) => set("tags", formData.tags.includes(tag) ? formData.tags.filter(t => t !== tag) : [...formData.tags, tag]);

  const Field = ({ label, error, children, required }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
        {label} {required && <span className="text-red-500 normal-case font-normal">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} />{error}</p>}
    </div>
  );

  const inputClass = (error) => cn(
    "w-full px-3.5 py-2.5 text-sm border rounded-xl outline-none transition-all bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400",
    error ? "border-red-300 dark:border-red-700 focus:border-red-400 ring-1 ring-red-200 dark:ring-red-800" : "border-gray-200 dark:border-gray-700 focus:border-orange-400 dark:focus:border-orange-500"
  );

  const pwStrength = formData.password.length === 0 ? 0 : formData.password.length < 6 ? 1 : formData.password.length < 10 ? 2 : formData.password.match(/[A-Z]/) && formData.password.match(/[0-9]/) ? 4 : 3;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", "bg-red-500", "bg-amber-500", "bg-blue-500", "bg-emerald-500"];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Fill in the details below to create a new user profile.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Personal Information</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" error={errors.name} required>
            <input value={formData.name} onChange={e => set("name", e.target.value)} placeholder="Alex Johnson" className={inputClass(errors.name)} />
          </Field>
          <Field label="Email Address" error={errors.email} required>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={formData.email} onChange={e => set("email", e.target.value)} type="email" placeholder="alex@company.io" className={cn(inputClass(errors.email), "pl-10")} />
            </div>
          </Field>
        </div>

        <Field label="Password" error={errors.password} required>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={formData.password} onChange={e => set("password", e.target.value)} type={showPassword ? "text" : "password"} placeholder="Min. 8 characters" className={cn(inputClass(errors.password), "pl-10 pr-10")} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <Eye size={15} />
            </button>
          </div>
          {formData.password && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[1,2,3,4].map(i => <div key={i} className={cn("h-1 flex-1 rounded-full transition-colors", i <= pwStrength ? strengthColor[pwStrength] : "bg-gray-200 dark:bg-gray-700")} />)}
              </div>
              <p className={cn("text-xs mt-1 font-medium", pwStrength <= 1 ? "text-red-500" : pwStrength === 2 ? "text-amber-500" : pwStrength === 3 ? "text-blue-500" : "text-emerald-500")}>{strengthLabel[pwStrength]}</p>
            </div>
          )}
        </Field>

        <Field label="Bio">
          <textarea value={formData.bio} onChange={e => set("bio", e.target.value)} rows={3} placeholder="Tell us a bit about yourself..." className={cn(inputClass(), "resize-none")} />
          <p className="text-xs text-gray-400 mt-1 text-right">{formData.bio.length}/280</p>
        </Field>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Role & Plan</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Role" error={errors.role} required>
            <select value={formData.role} onChange={e => set("role", e.target.value)} className={cn(inputClass(errors.role), "cursor-pointer")}>
              <option value="">Select role...</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Subscription Plan">
            <select value={formData.plan} onChange={e => set("plan", e.target.value)} className={cn(inputClass(), "cursor-pointer")}>
              <option value="">Select plan...</option>
              {plans.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Date of Birth">
          <div className="relative">
            <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="date" value={formData.dob} onChange={e => set("dob", e.target.value)} className={cn(inputClass(), "pl-10")} />
          </div>
        </Field>

        <Field label="Skills & Technologies">
          <div className="flex flex-wrap gap-2">
            {tagOptions.map(tag => (
              <button key={tag} type="button" onClick={() => toggleTag(tag)}
                className={cn("px-3 py-1.5 rounded-lg text-xs font-medium border transition-all", formData.tags.includes(tag) ? "bg-orange-600 border-orange-600 text-white" : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300 hover:text-orange-600")}>
                {tag}
              </button>
            ))}
          </div>
          {formData.tags.length > 0 && <p className="text-xs text-orange-500 mt-1">{formData.tags.length} selected</p>}
        </Field>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Preferences</h2>

        {[
          { key: "notifications", label: "Push Notifications", desc: "Receive alerts for important activity" },
          { key: "newsletter", label: "Newsletter", desc: "Weekly product updates and tips" },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between py-1">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
            </div>
            <button type="button" onClick={() => set(key, !formData[key])}
              className={cn("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", formData[key] ? "bg-orange-600" : "bg-gray-200 dark:bg-gray-700")}>
              <span className={cn("inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform", formData[key] ? "translate-x-6" : "translate-x-1")} />
            </button>
          </div>
        ))}

        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">Interface Theme</p>
          <div className="flex gap-2">
            {["light", "dark", "system"].map(t => (
              <button key={t} type="button" onClick={() => set("theme", t)}
                className={cn("flex-1 py-2.5 text-xs font-medium rounded-xl border transition-all capitalize", formData.theme === t ? "bg-orange-600 border-orange-600 text-white" : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300")}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Profile Photo</label>
          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-orange-300 dark:hover:border-orange-600 transition-colors group">
            <div className="flex flex-col items-center gap-1">
              <FileUp size={20} className="text-gray-300 group-hover:text-orange-400 transition-colors" />
              <p className="text-xs text-gray-400">{formData.file ? formData.file : "Click to upload or drag & drop"}</p>
              <p className="text-[11px] text-gray-300">PNG, JPG, GIF up to 5MB</p>
            </div>
            <input type="file" className="hidden" onChange={e => set("file", e.target.files[0]?.name)} />
          </label>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
        <label className={cn("flex items-start gap-3 cursor-pointer", errors.agreeTerms ? "text-red-500" : "")}>
          <div className="relative mt-0.5">
            <input type="checkbox" checked={formData.agreeTerms} onChange={e => set("agreeTerms", e.target.checked)} className="sr-only" />
            <div onClick={() => set("agreeTerms", !formData.agreeTerms)} className={cn("w-4 h-4 rounded border-2 flex items-center justify-center transition-colors cursor-pointer", formData.agreeTerms ? "bg-orange-600 border-orange-600" : "border-gray-300 dark:border-gray-600")}>
              {formData.agreeTerms && <Check size={10} className="text-white" />}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              I agree to the <span className="text-orange-600 dark:text-orange-400 font-medium underline">Terms of Service</span> and <span className="text-orange-600 dark:text-orange-400 font-medium underline">Privacy Policy</span>
            </p>
            {errors.agreeTerms && <p className="text-xs text-red-500 mt-0.5">{errors.agreeTerms}</p>}
          </div>
        </label>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={handleSubmit} disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white rounded-xl text-sm font-semibold transition-colors">
          {loading ? <><Loader2 size={16} className="animate-spin" /> Creating profile…</> : <>Create Profile <ArrowRight size={15} /></>}
        </button>
        <button type="button" onClick={() => setFormData({ name: "", email: "", password: "", bio: "", role: "", plan: "", tags: [], notifications: true, newsletter: false, theme: "light", file: null, dob: "", agreeTerms: false })}
          className="px-5 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          Reset
        </button>
      </div>
    </div>
  );
};

// ─── Analytics Page ───────────────────────────────────────────────────────────
const AnalyticsPage = () => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-xs">
        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1.5">{label}</p>
        {payload.map((e, i) => <div key={i} className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: e.color }} /><span className="text-gray-500">{e.name}:</span><span className="font-medium text-gray-900 dark:text-white">{e.value > 999 ? `$${(e.value / 1000).toFixed(0)}k` : e.value}</span></div>)}
      </div>
    );
  };

  const metrics = [
    { title: "Avg. Session", value: "4m 32s", change: "+12%", up: true, icon: Clock },
    { title: "Bounce Rate", value: "32.4%", change: "-5.1%", up: true, icon: Percent },
    { title: "Page Views", value: "1.2M", change: "+28.4%", up: true, icon: BarChart2 },
    { title: "Conversions", value: "3.8%", change: "+0.9%", up: true, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Insights into your platform performance.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{m.title}</p>
              <m.icon size={15} className="text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{m.value}</p>
            <span className={cn("text-xs font-semibold flex items-center gap-1", m.up ? "text-emerald-600" : "text-red-600")}>
              {m.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />} {m.change}
            </span>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-5">Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={REVENUE_DATA.slice(-6)} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="text-gray-100 dark:text-gray-800" stroke="currentColor" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-5">User Acquisition</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={USER_GROWTH.slice(-6)} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="text-gray-100 dark:text-gray-800" stroke="currentColor" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} className="text-gray-400" axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="users" name="Total" stroke="#6366f1" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="active" name="Active" stroke="#8b5cf6" strokeWidth={2.5} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// ─── Settings Page ────────────────────────────────────────────────────────────
const SettingsPage = ({ addToast }) => {
  const [activeTab, setActiveTab] = useState("general");
  const tabs = ["general", "security", "notifications", "billing", "api"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage your account preferences.</p>
      </div>

      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 w-fit">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={cn("px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize", activeTab === tab ? "bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200")}>
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-6">
        {activeTab === "general" && (
          <>
            <div className="flex items-center gap-4 pb-5 border-b border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-2xl font-bold">AJ</div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Alex Johnson</p>
                <p className="text-sm text-gray-500">alex@nexos.io · Administrator</p>
                <button className="text-xs text-orange-600 dark:text-orange-400 mt-1 font-medium">Change avatar</button>
              </div>
            </div>
            {[["Full Name", "Alex Johnson"], ["Email", "alex@nexos.io"], ["Company", "NexOS Inc."], ["Timezone", "UTC-8 Pacific"]].map(([label, val]) => (
              <div key={label} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 w-32 shrink-0">{label}</label>
                <input defaultValue={val} className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-orange-400" />
              </div>
            ))}
            <button onClick={() => addToast({ message: "Settings saved", type: "success" })} className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-medium transition-colors">Save changes</button>
          </>
        )}
        {activeTab !== "general" && (
          <EmptyState icon={Settings} title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Settings`} description="This section is under construction. Check back soon." />
        )}
      </div>
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ message, type = "info" }) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  const getPageComponent = () => {
    const props = { addToast };
    switch (activePage) {
      case "dashboard": return <DashboardPage {...props} />;
      case "users":
      case "users-list": return <DataTablePage {...props} data={MOCK_USERS} type="users" />;
      case "products": return <DataTablePage {...props} data={MOCK_PRODUCTS} type="products" />;
      case "orders": return <DataTablePage {...props} data={MOCK_ORDERS || RECENT_ORDERS.map((o,i) => ({...o, id: `ORD-${8800+i}`, customer: o.customer, email: `user${i}@acme.io`, status: o.status, amount: o.amount}))} type="orders" />;
      case "analytics": return <AnalyticsPage />;
      case "forms": return <FormsPage {...props} />;
      case "settings": return <SettingsPage {...props} />;
      default: return <DashboardPage {...props} />;
    }
  };

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
      <AppContext.Provider value={{ addToast }}>
        <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors")}>
          <Sidebar
            collapsed={collapsed} setCollapsed={setCollapsed}
            activePage={activePage} setActivePage={setActivePage}
            mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
          />
          <div className={cn("transition-all duration-300", collapsed ? "lg:ml-[60px]" : "lg:ml-[220px]")}>
            <Navbar activePage={activePage} collapsed={collapsed} setMobileOpen={setMobileOpen} addToast={addToast} />
            <main className="p-4 sm:p-6 max-w-[1400px] mx-auto">
              {getPageComponent()}
            </main>
          </div>
          <Toast toasts={toasts} removeToast={removeToast} />
        </div>
      </AppContext.Provider>
    </ThemeContext.Provider>
  );
}