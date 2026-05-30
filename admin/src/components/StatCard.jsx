import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../utils";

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

export default StatCard;
