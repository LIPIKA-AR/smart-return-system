export default function StatCard({ title, value, icon, colorClass, borderGlowClass, trendText }) {
  return (
    <div className={`glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between min-h-[140px] relative overflow-hidden group border-slate-800/80`}>
      {/* Background soft glowing orb */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-300 ${borderGlowClass}`} />

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{title}</p>
          <p className="text-white text-3xl font-extrabold mt-2 tracking-tight">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${colorClass}`}>
          {icon}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Live telemetry</span>
        {trendText && (
          <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" />
            {trendText}
          </span>
        )}
      </div>
    </div>
  );
}
