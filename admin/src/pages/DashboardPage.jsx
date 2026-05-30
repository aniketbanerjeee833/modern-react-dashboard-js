import { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, PieChart as RechartsPie, Pie, Cell, BarChart, Bar } from "recharts";
import { Download, RefreshCw, ArrowRight } from "lucide-react";
import Skeleton from "../components/Skeleton";
import StatusBadge from "../components/StatusBadge";
import { cn, formatCurrency } from "../utils";
import { REVENUE_DATA, USER_GROWTH, PIE_DATA, RECENT_ORDERS, ACTIVITIES } from "../data/mockData";
import EmptyState from "../components/EmptyState";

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

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:shadow-md group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">$1.24M</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center ring-1 bg-orange-50 dark:bg-orange-900/20 ring-orange-100 dark:ring-orange-900/30">
              <Download size={20} className="text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1"><ArrowRight size={13} className="text-emerald-500" />+18.2%</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:shadow-md group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">7,320</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center ring-1 bg-red-50 dark:bg-red-900/20 ring-red-100 dark:ring-red-900/30">
              <ArrowRight size={20} className="text-red-600 dark:text-red-400" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1"><ArrowRight size={13} className="text-emerald-500" />+12.8%</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:shadow-md group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Orders</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">3,841</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center ring-1 bg-emerald-50 dark:bg-emerald-900/20 ring-emerald-100 dark:ring-emerald-900/30">
              <ArrowRight size={20} className="text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1"><ArrowRight size={13} className="text-emerald-500" />+8.4%</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:shadow-md group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Active Products</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">248</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center ring-1 bg-amber-50 dark:bg-amber-900/20 ring-amber-100 dark:ring-amber-900/30">
              <ArrowRight size={20} className="text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-1"><ArrowRight size={13} className="text-red-500" />-2.1%</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">vs last month</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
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

      <div className="grid lg:grid-cols-3 gap-4">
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
              <Tooltip content={<CustomTooltip/>} />
              <Bar dataKey="users" name="Total" fill="#6366f1" radius={[3, 3, 0, 0]} />
              <Bar dataKey="active" name="Active" fill="#c7d2fe" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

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

export default DashboardPage;
