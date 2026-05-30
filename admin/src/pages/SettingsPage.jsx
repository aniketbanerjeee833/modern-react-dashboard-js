import { useState } from "react";
import { cn } from "../utils";
import { Settings } from "lucide-react";
import EmptyState from "../components/EmptyState";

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
            {[ ["Full Name", "Alex Johnson"], ["Email", "alex@nexos.io"], ["Company", "NexOS Inc."], ["Timezone", "UTC-8 Pacific"] ].map(([label, val]) => (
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

export default SettingsPage;
