import { useState, useEffect, useCallback } from "react";
import { getReturns } from "../services/api";
import StatCard from "../components/StatCard";
import ReturnTable from "../components/ReturnTable";

export default function Dashboard() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchReturns = useCallback(async (query = "") => {
    setLoading(true);
    try {
      const res = await getReturns(query);
      setReturns(res.data.data);
    } catch (err) {
      console.error("Failed to fetch returns", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReturns();
  }, [fetchReturns]);

  useEffect(() => {
    const timer = setTimeout(() => fetchReturns(search), 300);
    return () => clearTimeout(timer);
  }, [search, fetchReturns]);

  const total = returns.length;
  const approved = returns.filter((r) => r.status === "Approved").length;
  const rejected = returns.filter((r) => r.status === "Rejected").length;
  const rate = total > 0 ? ((approved / total) * 100).toFixed(1) : "0.0";

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950 text-slate-100 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8 animate-fade-in-up">
        {/* Header Widget */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl p-6 rounded-2xl">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] tracking-widest font-extrabold uppercase text-indigo-400">System Analytics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1 bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              Return Request Ledger
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
              Observe and inspect diagnostic metrics for customer returns.
            </p>
          </div>
          <button
            onClick={() => fetchReturns(search)}
            className="self-start sm:self-center bg-slate-800 hover:bg-slate-750 border border-slate-700/60 text-slate-350 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-lg"
          >
            <svg className={`w-3.5 h-3.5 ${loading ? "animate-spin text-indigo-400" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Telemetry
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Total Requests Logged"
            value={total}
            colorClass="bg-gradient-to-br from-indigo-500/10 to-indigo-500/20 text-indigo-400 border border-indigo-500/20"
            borderGlowClass="bg-indigo-500"
            trendText="Active database connection"
          />
          <StatCard
            title="Approved Requests"
            value={approved}
            colorClass="bg-gradient-to-br from-emerald-500/10 to-emerald-500/20 text-emerald-400 border border-emerald-500/20"
            borderGlowClass="bg-emerald-500"
            trendText={total > 0 ? `${((approved/total)*100).toFixed(0)}% contribution` : undefined}
          />
          <StatCard
            title="Rejected Requests"
            value={rejected}
            colorClass="bg-gradient-to-br from-red-500/10 to-red-500/20 text-red-400 border border-red-500/20"
            borderGlowClass="bg-red-500"
            trendText={total > 0 ? `${((rejected/total)*100).toFixed(0)}% contribution` : undefined}
          />
          <StatCard
            title="Decision Yield"
            value={`${rate}%`}
            colorClass="bg-gradient-to-br from-amber-500/10 to-amber-500/20 text-amber-400 border border-amber-500/20"
            borderGlowClass="bg-amber-500"
            trendText="Target goal >= 70%"
          />
        </div>

        {/* Search & Records Section */}
        <div className="space-y-6 bg-slate-900/10 border border-slate-900 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1 border-b border-slate-900">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Telemetry Stream Logs</h2>
              <p className="text-slate-400 text-xs mt-0.5">Filter the transaction records by Order ID index.</p>
            </div>

            <div className="relative">
              <svg
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search Order ID index..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-900/80 border border-slate-800/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white
                           placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                           focus:border-transparent w-full sm:w-64 transition-all"
              />
            </div>
          </div>

          <ReturnTable returns={returns} loading={loading} />
        </div>
      </div>
    </main>
  );
}
