import { cn } from "../utils";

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

export default StatusBadge;
