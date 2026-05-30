import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, LineChart, Line } from "recharts";
import { Clock, Percent, BarChart2, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../utils";
import { REVENUE_DATA, USER_GROWTH } from "../data/mockData";

const AnalyticsPage = () => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-xs">
        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1.5">{label}</p>
        {payload.map((e, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: e.color }} />
            <span className="text-gray-500">{e.name}:</span>
            <span className="font-medium text-gray-900 dark:text-white">{e.value > 999 ? `$${(e.value / 1000).toFixed(0)}k` : e.value}</span>
          </div>
        ))}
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

export default AnalyticsPage;
