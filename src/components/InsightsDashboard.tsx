import { useState } from "react";
import { UserProfile } from "../types";

interface InsightsDashboardProps {
  profile: UserProfile;
}

export default function InsightsDashboard({ profile }: InsightsDashboardProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>("Wed");
  const [timeframe, setTimeframe] = useState("Past 30 Days");
  
  // Simulated interactive subscriptions
  const [subscriptions, setSubscriptions] = useState([
    { id: "sub1", name: "StreamFlow Pro", price: 14.99, category: "Entertainment", active: true },
    { id: "sub2", name: "ZenYoga App", price: 19.00, category: "Health", active: true },
    { id: "sub3", name: "DesignAssets Monthly", price: 29.00, category: "Work", active: true }
  ]);

  const toggleSubscription = (id: string) => {
    setSubscriptions(prev =>
      prev.map(sub => (sub.id === id ? { ...sub, active: !sub.active } : sub))
    );
  };

  const activeCount = subscriptions.filter(s => s.active).length;
  const activeTotal = subscriptions.reduce((acc, curr) => curr.active ? acc + curr.price : acc, 0);

  // Weekly data for interactive Spending Velocity
  const velocityData = [
    { day: "Mon", spend: 45, budget: 60 },
    { day: "Tue", spend: 32, budget: 60 },
    { day: "Wed", spend: 78, budget: 60 }, // Highlights Wednesday
    { day: "Thu", spend: 20, budget: 60 },
    { day: "Fri", spend: 95, budget: 80 },
    { day: "Sat", spend: 110, budget: 80 },
    { day: "Sun", spend: 65, budget: 80 }
  ];

  const formatVal = (num: number) => {
    return profile.currency + num.toLocaleString(profile.id === "arjun" ? "en-IN" : "en-US");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-8 px-4">
      {/* Header Controls */}
      <section className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="font-sans text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight">
            Financial Intelligence
          </h1>
          <p className="text-slate-500 font-medium text-xs md:text-sm mt-1">
            Real-time balance velocity and personalized consumption profiling.
          </p>
        </div>
        
        <div className="flex gap-2.5 w-full sm:w-auto">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option>Past 7 Days</option>
            <option>Past 30 Days</option>
            <option>Past 6 Months</option>
          </select>
          <button
            onClick={() => alert("Your custom PDF financial report download has been queued. Lumina Coach will send a notification shortly.")}
            className="flex items-center justify-center gap-1.5 border border-blue-600/30 text-blue-600 bg-blue-50/20 hover:bg-blue-50 hover:border-blue-600 font-extrabold text-xs px-4 py-2 rounded-xl shadow-sm transition-all cursor-pointer flex-1 sm:flex-initial"
          >
            <span className="material-symbols-outlined text-sm font-bold">download</span>
            Export PDF
          </button>
        </div>
      </section>

      {/* Grid Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Spending Velocity Bar Chart Panel (Desktop) */}
        <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-base font-bold text-slate-700">Spending Velocity</h3>
            <p className="text-slate-400 text-[11px] font-semibold mt-0.5">Daily cashflow outflows compared to weekly target budgets.</p>
          </div>

          {/* SVG Multi Bar Chart */}
          <div className="h-52 w-full flex items-end justify-between px-2 pt-6 pb-2 gap-2">
            {velocityData.map((data) => (
              <div
                key={data.day}
                onClick={() => setSelectedDay(data.day)}
                className="flex-1 flex flex-col items-center gap-2 group cursor-pointer"
              >
                {/* Visualizer Tower */}
                <div className="w-full relative h-40 flex items-end justify-center">
                  {/* Budget Marker line */}
                  <div
                    className="absolute w-full border-t border-dashed border-red-400/30 z-0 pointer-events-none"
                    style={{ bottom: `${data.budget}%` }}
                    title={`Budget: ${formatVal(data.budget)}`}
                  ></div>

                  {/* Spending Bar fill */}
                  <div
                    className={`w-5/6 rounded-t-lg transition-all duration-300 relative z-10 ${
                      selectedDay === data.day
                        ? "bg-blue-600 shadow-md scale-x-105"
                        : "bg-slate-200 group-hover:bg-blue-200"
                    }`}
                    style={{ height: `${data.spend}%` }}
                  >
                    {/* Hover Tooltip */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                      {formatVal(data.spend)}
                    </div>
                  </div>
                </div>

                {/* Day label */}
                <span
                  className={`text-xs font-bold transition-colors ${
                    selectedDay === data.day ? "text-blue-600 font-extrabold" : "text-slate-400"
                  }`}
                >
                  {data.day}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
            <span className="text-slate-400">
              Selected Day: <span className="font-bold text-slate-700">{selectedDay || "None"}</span>
            </span>
            <div className="flex gap-4 font-semibold text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-blue-600"></span> Outflow
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-0.5 border-t border-dashed border-red-400"></span> Budget
              </span>
            </div>
          </div>
        </div>

        {/* Spend Categories Pie Chart (Circular visualizer) */}
        <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-base font-bold text-slate-700">Spend Categories</h3>
            <p className="text-slate-400 text-[11px] font-semibold mt-0.5">Top outbound categories based on this calendar billing cycle.</p>
          </div>

          <div className="relative w-40 h-40 mx-auto my-4 flex items-center justify-center">
            {/* SVG Donut */}
            <svg className="w-full h-full -rotate-90">
              {/* Sector 1: Housing (60%) */}
              <circle
                className="text-blue-900"
                cx="80"
                cy="80"
                fill="transparent"
                r="56"
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray="351.85"
                strokeDashoffset="140.74" // 351.85 * (1 - 0.6)
              />
              {/* Sector 2: Dining (25%) */}
              <circle
                className="text-teal-500"
                cx="80"
                cy="80"
                fill="transparent"
                r="56"
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray="351.85"
                strokeDashoffset="263.88" // 351.85 * (1 - 0.25)
                style={{ transform: "rotate(216deg)", transformOrigin: "80px 80px" }}
              />
              {/* Sector 3: Groceries & Others (15%) */}
              <circle
                className="text-amber-500"
                cx="80"
                cy="80"
                fill="transparent"
                r="56"
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray="351.85"
                strokeDashoffset="299.07" // 351.85 * (1 - 0.15)
                style={{ transform: "rotate(306deg)", transformOrigin: "80px 80px" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-black text-slate-800">{formatVal(profile.id === "arjun" ? 42800 : 2840)}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Total Spend</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 pt-4 border-t border-slate-50 text-[10px] font-bold text-center">
            <div>
              <span className="block text-blue-900 font-extrabold uppercase">Housing</span>
              <span className="text-slate-500 text-[11px]">60%</span>
            </div>
            <div>
              <span className="block text-teal-600 font-extrabold uppercase">Dining</span>
              <span className="text-slate-500 text-[11px]">25%</span>
            </div>
            <div>
              <span className="block text-amber-600 font-extrabold uppercase">Others</span>
              <span className="text-slate-500 text-[11px]">15%</span>
            </div>
          </div>
        </div>

        {/* AI Clean Subscription Audit Card */}
        <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-sans text-base font-bold text-slate-700">Recurring Subscription Scan</h3>
                <p className="text-slate-400 text-[11px] font-semibold mt-0.5">Identified underutilized recurring accounts optimized for cash flow.</p>
              </div>
              <span className="bg-amber-100 text-amber-700 border border-amber-200 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Audit Pending
              </span>
            </div>

            <div className="space-y-3.5 mt-5">
              {subscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                    sub.active
                      ? "bg-slate-50 border-slate-200/60"
                      : "bg-red-50/10 border-red-100/50 line-through text-slate-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-lg ${sub.active ? "text-slate-500" : "text-slate-300"}`}>
                      {sub.category === "Entertainment" ? "movie" : sub.category === "Health" ? "exercise" : "settings"}
                    </span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">{sub.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold">{sub.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-black text-xs text-slate-700">-{formatVal(sub.price)}</span>
                    <button
                      onClick={() => toggleSubscription(sub.id)}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                        sub.active
                          ? "bg-red-50 hover:bg-red-100 text-red-600"
                          : "bg-blue-50 hover:bg-blue-100 text-blue-600"
                      }`}
                    >
                      {sub.active ? "Cancel" : "Keep"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-slate-50 flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-400">Total active recurring fees:</span>
            <span className="text-slate-800 font-extrabold">{formatVal(activeTotal)}/mo</span>
          </div>
        </div>

        {/* Savings Trajectory Panel */}
        <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-base font-bold text-slate-700">Savings Goals Trajectory</h3>
            <p className="text-slate-400 text-[11px] font-semibold mt-0.5">Real-time tracker of locked funding milestones.</p>
            
            <div className="space-y-4 mt-5">
              {profile.goals.map((g) => (
                <div key={g.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{g.name}</span>
                    <span className="text-slate-400">
                      {formatVal(g.current)} / <span className="text-slate-700 font-extrabold">{formatVal(g.target)}</span>
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-teal-600 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, (g.current / g.target) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* High Yield FD Alert */}
          <div className="p-4 rounded-2xl bg-blue-50/10 border border-blue-100/30 flex items-center gap-3 mt-6">
            <span className="material-symbols-outlined text-blue-600 text-xl font-semibold">savings</span>
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-slate-800">High Yield Opportunity Alert</h4>
              <p className="text-slate-400 mt-0.5 leading-relaxed font-semibold">Converting checking allocations into locked term yield saves tax outflows.</p>
            </div>
          </div>
        </div>

        {/* Investment Risk Profile Matrix */}
        <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-base font-bold text-slate-700">Asset Profile Allocation</h3>
            <p className="text-slate-400 text-[11px] font-semibold mt-0.5">Automated asset index modeling based on risk capacity.</p>
          </div>

          <div className="flex items-center gap-6 my-4">
            <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-slate-100" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8" />
                <circle className="text-teal-600" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeLinecap="round" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="75.36" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-black text-teal-600">MODERATE</span>
              </div>
            </div>
            
            <div className="flex-1 space-y-2 text-xs font-semibold">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-900"></span> Equities</span>
                <span className="text-slate-800 font-extrabold">62%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span> Safe Bonds</span>
                <span className="text-slate-800 font-extrabold">28%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Commodities / Cash</span>
                <span className="text-slate-800 font-extrabold">10%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Health Reports List */}
        <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
          <h3 className="font-sans text-base font-bold text-slate-800 mb-4">Latest Portfolio Audits</h3>
          <div className="divide-y divide-slate-50 space-y-2.5">
            <div className="flex justify-between items-center py-1.5 text-xs font-semibold hover:bg-slate-50/50 rounded-xl px-2">
              <span className="text-slate-700">Quarterly Wealth Outlook</span>
              <span className="text-blue-600 hover:underline cursor-pointer flex items-center gap-0.5">Download <span className="material-symbols-outlined text-xs">arrow_outward</span></span>
            </div>
            <div className="flex justify-between items-center py-1.5 text-xs font-semibold hover:bg-slate-50/50 rounded-xl px-2">
              <span className="text-slate-700">Net Worth Trajectory Audits</span>
              <span className="text-blue-600 hover:underline cursor-pointer flex items-center gap-0.5">Download <span className="material-symbols-outlined text-xs">arrow_outward</span></span>
            </div>
            <div className="flex justify-between items-center py-1.5 text-xs font-semibold hover:bg-slate-50/50 rounded-xl px-2">
              <span className="text-slate-700">Tax Efficiency Optimizer Scan</span>
              <span className="text-blue-600 hover:underline cursor-pointer flex items-center gap-0.5">Download <span className="material-symbols-outlined text-xs">arrow_outward</span></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
