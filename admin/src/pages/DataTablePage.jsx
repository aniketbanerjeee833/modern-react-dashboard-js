import { useState } from "react";
import { ChevronUp, ChevronDown, ChevronFirst, ChevronLeft, ChevronRight, ChevronLast, Search, Filter, Loader2, Trash2, Download, Eye, Edit } from "lucide-react";
import { cn } from "../utils";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";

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
          <Download size={15} /> Add {type.slice(0, -1)}
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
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

      <ConfirmDialog open={!!deleteModal} onClose={() => setDeleteModal(null)} onConfirm={() => { addToast({ message: `${deleteModal?.name} deleted`, type: "error" }); setDeleteModal(null); }}
        title="Delete record" description={`Are you sure you want to delete "${deleteModal?.name}"? This action cannot be undone.`} danger />
    </div>
  );
};

export default DataTablePage;
