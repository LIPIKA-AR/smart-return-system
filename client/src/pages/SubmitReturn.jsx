import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitReturn } from "../services/api";
import Notification from "../components/Notification";

const initialForm = {
  customer_name: "",
  order_id: "",
  product_name: "",
  purchase_date: "",
  return_reason: "",
  item_condition: "",
};

export default function SubmitReturn() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSubmitting(true);

    try {
      const res = await submitReturn(form);
      const status = res.data.data.status;
      setNotification({
        type: "success",
        message: `Request Evaluated: ${status}! Score: ${res.data.data.score}`,
      });
      setForm(initialForm);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
        setNotification({ type: "error", message: err.response.data.errors[0] });
      } else {
        setNotification({ type: "error", message: "Network transmission error. Please retry." });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950 text-slate-100 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 animate-fade-in-up">
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Policy Details & Interactive Explainer */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6">
              <span className="text-[10px] tracking-widest font-extrabold uppercase text-indigo-400">Automated Rules Engine</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1 leading-tight">
                Submit Request
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Our decision logic instantly processes returns using standard telemetry checks. Check details of the score policy below.
              </p>
            </div>

            {/* Diagnostic Rules Cards */}
            <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 space-y-4">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-350">Diagnostic Scoring Table</h3>
              
              <div className="space-y-3">
                {/* Rule 1 */}
                <div className="flex items-start gap-3 p-3 bg-slate-950/40 border border-slate-850/60 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    30d
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-200">Purchase date ≤ 30 days</h4>
                      <span className="text-[11px] font-extrabold text-indigo-400">+50 pts</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Requests older than 30 days fail validation check.</p>
                  </div>
                </div>

                {/* Rule 2 */}
                <div className="flex items-start gap-3 p-3 bg-slate-950/40 border border-slate-850/60 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    NW
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-200 font-semibold">New item condition</h4>
                      <span className="text-[11px] font-extrabold text-emerald-400">+50 pts</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Item is unopened, sealed, and unused.</p>
                  </div>
                </div>

                {/* Rule 3 */}
                <div className="flex items-start gap-3 p-3 bg-slate-950/40 border border-slate-850/60 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    GD
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-200 font-semibold">Good item condition</h4>
                      <span className="text-[11px] font-extrabold text-amber-400">+30 pts</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Minor signs of wear or unsealed package.</p>
                  </div>
                </div>

                {/* Rule 4 */}
                <div className="flex items-start gap-3 p-3 bg-slate-950/40 border border-slate-850/60 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    DM
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-200 font-semibold">Damaged condition</h4>
                      <span className="text-[11px] font-extrabold text-red-400">-20 pts</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Visual defects or hardware failures.</p>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-gradient-to-r from-indigo-950/30 to-purple-950/30 border border-indigo-900/30 rounded-xl text-center">
                <p className="text-[11px] text-indigo-300 font-medium">
                  Approval threshold requirement is **&ge; 80 points**
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Form Interface */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-350 border-b border-slate-800 pb-3">Request Form Registry</h3>

              {errors.length > 0 && (
                <div className="bg-red-950/30 border border-red-500/30 rounded-xl p-4 space-y-1.5">
                  {errors.map((err, i) => (
                    <p key={i} className="text-red-400 text-xs flex items-start gap-2 font-medium">
                      <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {err}
                    </p>
                  ))}
                </div>
              )}

              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-450 mb-2">Customer Full Name</label>
                <input
                  type="text"
                  name="customer_name"
                  required
                  value={form.customer_name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                             placeholder-slate-550 focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                             focus:border-transparent transition-all"
                />
              </div>

              {/* Order ID & Product Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-455 mb-2">Order ID index</label>
                  <input
                    type="text"
                    name="order_id"
                    required
                    value={form.order_id}
                    onChange={handleChange}
                    placeholder="e.g. ORD-2026-99"
                    className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                               placeholder-slate-550 focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                               focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-455 mb-2">Product Name</label>
                  <input
                    type="text"
                    name="product_name"
                    required
                    value={form.product_name}
                    onChange={handleChange}
                    placeholder="e.g. Mechanical Keyboard"
                    className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                               placeholder-slate-550 focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                               focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Purchase Date & Item Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-460 mb-2">Purchase Date</label>
                  <input
                    type="date"
                    name="purchase_date"
                    required
                    value={form.purchase_date}
                    onChange={handleChange}
                    max={today}
                    className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                               focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-transparent transition-all
                               [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-460 mb-2">Item Condition</label>
                  <select
                    name="item_condition"
                    required
                    value={form.item_condition}
                    onChange={handleChange}
                    className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                               focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-transparent transition-all
                               appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select item state</option>
                    <option value="New">New — Unopened / Sealed</option>
                    <option value="Good">Good — Minor signs of wear</option>
                    <option value="Damaged">Damaged — Defects / Broken</option>
                  </select>
                </div>
              </div>

              {/* Return Reason */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-465 mb-2">Reason for Return</label>
                <textarea
                  name="return_reason"
                  required
                  value={form.return_reason}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your reasoning details (min 10 characters)..."
                  className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white
                             placeholder-slate-550 focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                             focus:border-transparent transition-all resize-none"
                />
                <p className="text-[10px] text-slate-500 mt-1.5 flex items-center justify-between">
                  <span>Please describe in detail</span>
                  <span className={form.return_reason.length >= 10 ? "text-indigo-400" : "text-red-400"}>
                    {form.return_reason.length}/10 characters
                  </span>
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-indigo-650 to-purple-650 hover:from-indigo-600 hover:to-purple-600
                           text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all duration-300
                           shadow-lg shadow-indigo-500/15 hover:shadow-xl hover:shadow-indigo-500/25
                           disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-t border-indigo-400/20"
              >
                {submitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Evaluating Telemetry...
                  </>
                ) : (
                  "Initiate Automated Evaluation"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
