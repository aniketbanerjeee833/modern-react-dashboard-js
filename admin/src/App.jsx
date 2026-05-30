import { useState, useEffect, useCallback } from "react";
import ThemeContext from "./context/ThemeContext";
import AppContext from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import DashboardPage from "./pages/DashboardPage";
import DataTablePage from "./pages/DataTablePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import FormsPage from "./pages/FormsPage";
import SettingsPage from "./pages/SettingsPage";
import { MOCK_USERS, MOCK_PRODUCTS, RECENT_ORDERS } from "./data/mockData";
import "./App.css";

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
      case "orders": return <DataTablePage {...props} data={MOCK_ORDERS || RECENT_ORDERS.map((o, i) => ({ ...o, id: `ORD-${8800 + i}`, customer: o.customer, email: `user${i}@acme.io`, status: o.status, amount: o.amount }))} type="orders" />;
      case "analytics": return <AnalyticsPage />;
      case "forms": return <FormsPage {...props} />;
      case "settings": return <SettingsPage {...props} />;
      default: return <DashboardPage {...props} />;
    }
  };

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
      <AppContext.Provider value={{ addToast }}>
        <div className={dark ? "min-h-screen bg-gray-950 transition-colors" : "min-h-screen bg-gray-50 transition-colors"}>
          <Sidebar
            collapsed={collapsed} setCollapsed={setCollapsed}
            activePage={activePage} setActivePage={setActivePage}
            mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
          />
          <div className={collapsed ? "transition-all duration-300 lg:ml-[60px]" : "transition-all duration-300 lg:ml-[220px]"}>
            <Navbar activePage={activePage} setMobileOpen={setMobileOpen} addToast={addToast} />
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
