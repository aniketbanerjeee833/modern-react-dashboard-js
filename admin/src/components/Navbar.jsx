import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { cn } from "../utils";
import { Bell, Search, ChevronDown, Menu, Sun, Moon, Users, ShoppingCart, AlertCircle, CheckCircle2, User, CreditCard, Settings, HelpCircle, LogOut, ArrowRight } from "lucide-react";

const Navbar = ({ activePage, setMobileOpen, addToast }) => {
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
          <ChevronDown size={14} className="text-gray-300 dark:text-gray-700 rotate-90" />
          <span className="text-gray-900 dark:text-white font-medium">{breadcrumb}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search anything…"
            className="w-56 pl-9 pr-4 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-orange-300 dark:focus:border-orange-600 rounded-lg outline-none text-gray-900 dark:text-white placeholder-gray-400 transition-all focus:w-72"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
        </div>

        <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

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

export default Navbar;
