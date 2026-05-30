import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { cn } from "../utils";
import { Zap, ChevronRight, ChevronLeft, X, MoreHorizontal } from "lucide-react";
import { NAV_ITEMS } from "../data/mockData";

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

          {collapsed && isHovered && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 pointer-events-none">
              <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
                {item.label}
                {item.badge && <span className="ml-2 bg-orange-500 text-white px-1.5 rounded-full">{item.badge}</span>}
              </div>
            </div>
          )}
        </div>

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

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex absolute -right-3 top-16 w-6 h-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full items-center justify-center shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5 scrollbar-thin">
        {NAV_ITEMS.map(item => <SidebarItem key={item.id} item={item} />)}
      </nav>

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

      <div className={cn(
        "hidden lg:flex flex-col fixed left-0 top-0 bottom-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 z-30",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}>
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;
