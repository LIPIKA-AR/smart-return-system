import { useState } from "react";
import StatusBadge from "./StatusBadge";
import ReturnDetailModal from "./ReturnDetailModal";

export default function ReturnTable({ returns, loading }) {
  const [selectedItem, setSelectedItem] = useState(null);

  if (loading) {
    return (
      <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-16 text-center animate-pulse">
        <div className="inline-flex flex-col items-center gap-4">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          </div>
          <span className="text-slate-400 text-xs tracking-wider uppercase font-semibold">Reading telemetry stream...</span>
        </div>
      </div>
    );
  }

  if (!returns || returns.length === 0) {
    return (
      <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-16 text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-white font-bold text-lg">No return request logs found</h3>
        <p className="text-slate-400 text-xs mt-1.5 max-w-xs mx-auto leading-relaxed">
          No matches were found. Try modifying your search filter or submit a return request.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-950/40">
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Log ID</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Customer</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Order ID</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Product</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Purchase Date</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Condition</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500 text-center">Score</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-wider text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {returns.map((item) => {
                const isApproved = item.status === "Approved";
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-800/30 transition-all duration-200 group cursor-pointer"
                    onClick={() => setSelectedItem(item)}
                  >
                    <td className="px-6 py-4.5 font-mono text-[11px] text-slate-500">
                      #{String(item.id).padStart(4, "0")}
                    </td>
                    <td className="px-6 py-4.5">
                      <div className="font-semibold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                        {item.customer_name}
                      </div>
                    </td>
                    <td className="px-6 py-4.5">
                      <span className="bg-slate-950/60 text-slate-400 font-mono text-[11px] px-2.5 py-1 rounded-md border border-slate-800/80">
                        {item.order_id}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-slate-300 font-medium">
                      {item.product_name}
                    </td>
                    <td className="px-6 py-4.5 text-slate-400 text-xs">
                      {new Date(item.purchase_date).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4.5">
                      <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-md border
                        ${item.item_condition === "New"
                          ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                          : item.item_condition === "Good"
                          ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                          : "bg-slate-600/15 border-slate-650 text-slate-400"}`}
                      >
                        {item.item_condition}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-center">
                      <span className={`font-extrabold text-sm ${isApproved ? "text-emerald-400 text-glow-emerald" : "text-red-400"}`}>
                        {item.score > 0 ? `+${item.score}` : item.score}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-6 py-4.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="bg-slate-800 hover:bg-indigo-600 hover:text-white border border-slate-700/60 hover:border-indigo-500/40 text-slate-300 text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ml-auto"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        Diagnostics
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Diagnostics Modal Popup */}
      {selectedItem && (
        <ReturnDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </>
  );
}
