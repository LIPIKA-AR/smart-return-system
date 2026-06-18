export default function ReturnDetailModal({ item, onClose }) {
  if (!item) return null;

  const isApproved = item.status === "Approved";
  const daysDiff = Math.floor((new Date() - new Date(item.purchase_date)) / (1000 * 60 * 60 * 24));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden animate-slide-in">
        {/* Header decoration */}
        <div className={`h-2 w-full ${isApproved ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-gradient-to-r from-red-500 to-rose-500"}`} />

        <div className="p-6">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-slate-500">REQUEST ID #{item.id}</span>
              <h3 className="text-white text-xl font-bold mt-0.5">{item.product_name}</h3>
              <p className="text-slate-400 text-sm mt-0.5">Ordered by <span className="text-slate-200 font-semibold">{item.customer_name}</span></p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white bg-slate-800/60 p-1.5 rounded-lg border border-slate-700/60 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-950/40 p-3.5 border border-slate-800/50 rounded-xl">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Order ID</span>
              <p className="text-indigo-400 font-mono text-sm mt-1">{item.order_id}</p>
            </div>
            <div className="bg-slate-950/40 p-3.5 border border-slate-800/50 rounded-xl">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Purchase Date</span>
              <p className="text-slate-200 font-medium text-sm mt-1">{new Date(item.purchase_date).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Scoring Diagnostics Card */}
          <div className="bg-slate-950/70 border border-slate-850/80 rounded-xl p-5 mt-6 space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-widest text-indigo-400">Decision Engine Diagnostic</h4>

            <div className="space-y-2.5">
              {/* Timeline Point */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${daysDiff <= 30 ? "bg-emerald-400" : "bg-red-400"}`} />
                  <span className="text-slate-300">Purchase date check ({daysDiff} days ago)</span>
                </div>
                <span className={`font-semibold ${daysDiff <= 30 ? "text-emerald-400" : "text-slate-500"}`}>
                  {daysDiff <= 30 ? "+50 pts" : "0 pts"}
                </span>
              </div>

              {/* Condition Point */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span className="text-slate-300">Item condition ({item.item_condition})</span>
                </div>
                <span className={`font-semibold ${item.item_condition === "New" ? "text-emerald-400" : item.item_condition === "Good" ? "text-emerald-500" : "text-red-400"}`}>
                  {item.item_condition === "New" ? "+50 pts" : item.item_condition === "Good" ? "+30 pts" : "-20 pts"}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-800/80 my-2" />

              {/* Total Summary */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-200 font-bold">Total Decision Score</span>
                <span className={`text-lg font-black ${isApproved ? "text-emerald-400" : "text-red-400"}`}>
                  {item.score} pts
                </span>
              </div>

              {/* Final status badge */}
              <div className={`mt-3 p-3 rounded-lg text-xs font-semibold text-center flex items-center justify-center gap-2
                ${isApproved ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                <span className="w-2 h-2 rounded-full animate-pulse bg-current" />
                System Action: {isApproved ? "Approved & Authorized Return" : "Rejected & Denied Return"}
              </div>
            </div>
          </div>

          {/* Reason Block */}
          <div className="mt-6">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-2">Customer Declaration Reason</span>
            <div className="bg-slate-950/30 border border-slate-850/60 p-4 rounded-xl text-slate-300 text-xs leading-relaxed italic">
              "{item.return_reason}"
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-750 border border-slate-700/80 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all"
            >
              Close Diagnostics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
