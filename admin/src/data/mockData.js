import { Users, ShoppingCart, TrendingUp, AlertCircle, Shield, CheckCircle2, LayoutDashboard, Package, BarChart2, FileText, Settings, List } from "lucide-react";

export const MOCK_USERS = Array.from({ length: 48 }, (_, i) => ({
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

export const MOCK_PRODUCTS = Array.from({ length: 24 }, (_, i) => ({
  id: `PRD-${String(i + 2001).padStart(4, "0")}`,
  name: ["Analytics Suite", "DataVault Pro", "CloudSync", "SecureAuth", "FlowEngine",
    "MetricsX", "PipelineHub", "APIForge", "StreamBase", "QueryMaster"][i % 10],
  category: ["Analytics", "Storage", "Integration", "Security", "Automation"][i % 5],
  price: `$${(Math.random() * 499 + 9).toFixed(2)}/mo`,
  stock: Math.floor(Math.random() * 1000) + 10,
  status: ["Active", "Active", "Draft", "Archived"][i % 4],
  sales: Math.floor(Math.random() * 5000) + 100,
}));

export const REVENUE_DATA = [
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

export const USER_GROWTH = [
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

export const PIE_DATA = [
  { name: "Enterprise", value: 38, color: "#6366f1" },
  { name: "Pro", value: 29, color: "#8b5cf6" },
  { name: "Starter", value: 21, color: "#06b6d4" },
  { name: "Free", value: 12, color: "#10b981" },
];

export const RECENT_ORDERS = [
  { id: "ORD-8841", customer: "Alex Morgan", product: "Enterprise Suite", amount: "$2,400", status: "Completed", date: "2 min ago" },
  { id: "ORD-8840", customer: "Jordan Chen", product: "DataVault Pro", amount: "$899", status: "Processing", date: "18 min ago" },
  { id: "ORD-8839", customer: "Sam Rivera", product: "CloudSync", amount: "$299", status: "Completed", date: "1h ago" },
  { id: "ORD-8838", customer: "Taylor Kim", product: "SecureAuth", amount: "$599", status: "Pending", date: "3h ago" },
  { id: "ORD-8837", customer: "Casey Walsh", product: "FlowEngine", amount: "$149", status: "Cancelled", date: "5h ago" },
];

export const ACTIVITIES = [
  { icon: Users, color: "orange", text: "3 new users registered", time: "5m ago" },
  { icon: ShoppingCart, color: "red", text: "New order #ORD-8841 placed", time: "12m ago" },
  { icon: TrendingUp, color: "emerald", text: "Revenue target 78% achieved", time: "1h ago" },
  { icon: AlertCircle, color: "amber", text: "Server usage at 87% capacity", time: "2h ago" },
  { icon: Shield, color: "orange", text: "Security scan completed", time: "3h ago" },
  { icon: CheckCircle2, color: "emerald", text: "Database backup successful", time: "4h ago" },
];

export const NAV_ITEMS = [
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
