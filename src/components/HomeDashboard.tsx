import { useState } from "react";
import { UserProfile } from "../types";

interface HomeDashboardProps {
  profile: UserProfile;
  setActiveTab: (tab: string) => void;
}

export default function HomeDashboard({ profile, setActiveTab }: HomeDashboardProps) {
  const [insightDismissed, setDismissed] = useState(false);
  const [assets, setAssets] = useState(profile.assets);
  const [spend, setSpend] = useState(profile.monthlySpend);

  const formatCurrency = (val: number) => {
    return profile.currency + val.toLocaleString(profile.id === "arjun" ? "en-IN" : "en-US");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-8 px-4">
      {/* Personalized Greeting */}
      <section className="mb-6">
        <h1 className="font-sans text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight">
          Good morning, {profile.name}
        </h1>
        <p className="text-slate-500 font-medium mt-1.5 text-sm md:text-base">
          Your AI financial coach has analyzed your latest transactions.
        </p>
      </section>

      {/* Bento Grid Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Financial Health Score (Bento Left) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm flex flex-col items-center justify-center premium-shadow transition-transform hover:-translate-y-1 duration-300">
          <h3 className="font-sans text-base font-bold text-slate-700 mb-4">Financial Health</h3>
          <div className="relative w-44 h-44 mb-4 flex items-center justify-center">
            {/* SVG Ring */}
            <svg className="w-full h-full -rotate-90">
              <circle
                className="text-slate-100"
                cx="88"
                cy="88"
                fill="transparent"
                r="72"
                stroke="currentColor"
                strokeWidth="10"
              />
              <circle
                className="text-blue-600 transition-all duration-1000 ease-out"
                cx="88"
                cy="88"
                fill="transparent"
                r="72"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="10"
                strokeDasharray="452.38"
                strokeDashoffset={452.38 - (452.38 * profile.healthScore) / 100}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-blue-900 tracking-tighter">
                {profile.healthScore}
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                {profile.healthStatus}
              </span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-500">
              You're in the top <span className="text-emerald-600 font-bold">12%</span> of savers this month.
            </p>
          </div>
        </div>

        {/* AI Insight Spotlight (Bento Right) */}
        {!insightDismissed ? (
          <div className="md:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm border-l-4 border-l-teal-600 relative overflow-hidden flex flex-col justify-between premium-shadow transition-transform hover:-translate-y-1 duration-300">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-teal-600 font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
                  smart_toy
                </span>
                <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">
                  Coach Insight
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 mb-3 tracking-tight">
                You can save <span className="text-blue-600">{formatCurrency(profile.id === "arjun" ? 5000 : 124)} more</span> this month
              </h2>
              <p className="text-slate-500 font-medium text-sm md:text-base leading-relaxed max-w-xl">
                Based on your recurring subscriptions and weekend spending patterns, shifting your dining out budget could boost your SIP contributions by 15%.
              </p>
            </div>
            <div className="relative z-10 flex gap-3 mt-6">
              <button
                onClick={() => setActiveTab("coach")}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Analyze Spending
              </button>
              <button
                onClick={() => setDismissed(true)}
                className="border border-slate-200 text-slate-500 hover:text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-95 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
            
            {/* Background Decorative Rings */}
            <div className="absolute -right-16 -bottom-16 w-48 h-44 bg-teal-50/40 rounded-full blur-2xl"></div>
          </div>
        ) : (
          <div className="md:col-span-8 bg-slate-50/60 rounded-3xl p-6 border border-dashed border-slate-200 flex flex-col items-center justify-center text-center premium-shadow">
            <span className="material-symbols-outlined text-slate-300 text-4xl mb-2">check_circle</span>
            <p className="text-slate-400 font-semibold">Spending Insight optimized for this month!</p>
            <button
              onClick={() => setDismissed(false)}
              className="text-xs text-blue-600 font-bold hover:underline mt-2"
            >
              Reset view
            </button>
          </div>
        )}

        {/* Recommended Actions */}
        <div className="md:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-slate-700 px-1">Recommended for You</h3>
          
          <div
            onClick={() => setActiveTab("discover")}
            className="bg-white rounded-2xl p-4 border border-slate-200/50 flex items-center justify-between hover:bg-blue-50/30 transition-all duration-300 cursor-pointer group premium-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100/60 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined font-semibold">trending_up</span>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">Start SIP</p>
                <p className="text-xs font-semibold text-slate-400">Boost wealth with auto-invest</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </div>

          <div
            onClick={() => setActiveTab("profile")}
            className="bg-white rounded-2xl p-4 border border-slate-200/50 flex items-center justify-between hover:bg-teal-50/30 transition-all duration-300 cursor-pointer group premium-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100/60 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined font-semibold">schedule_send</span>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">Enable AutoPay</p>
                <p className="text-xs font-semibold text-slate-400">Never miss a credit card bill</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </div>
        </div>

        {/* Product Adoption & Monthly Summary */}
        <div className="md:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm premium-shadow transition-transform hover:-translate-y-1 duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-sans text-base font-bold text-slate-700">Lumina Ecosystem Adoption</h3>
            <span className="text-blue-600 font-extrabold text-sm">{profile.adoptionPercentage}% Complete</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-1000"
              style={{ width: `${profile.adoptionPercentage}%` }}
            ></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-blue-50/20 border border-blue-100/40">
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Total Assets</p>
              <p className="text-lg font-black text-slate-800">{formatCurrency(assets)}</p>
              <div className="mt-1 text-emerald-600 flex items-center gap-0.5 text-xs font-bold">
                <span className="material-symbols-outlined text-sm font-semibold">arrow_upward</span>
                {profile.assetsChange}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-teal-50/20 border border-teal-100/40">
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Monthly Spend</p>
              <p className="text-lg font-black text-slate-800">{formatCurrency(spend)}</p>
              <div className="mt-1 text-emerald-600 flex items-center gap-0.5 text-xs font-bold">
                <span className="material-symbols-outlined text-sm font-semibold">arrow_downward</span>
                {profile.spendChange}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar (Quick Actions) */}
      <div className="flex justify-center pt-8">
        <div className="bg-blue-900 text-white rounded-full px-6 py-3.5 flex gap-10 items-center shadow-xl border border-blue-800/40 hover:shadow-2xl transition-all">
          <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-transform cursor-pointer">
            <span className="material-symbols-outlined text-2xl">payments</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Pay</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-transform cursor-pointer">
            <span className="material-symbols-outlined text-2xl">swap_horiz</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Transfer</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-transform cursor-pointer">
            <span className="material-symbols-outlined text-2xl">qr_code_scanner</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Scan</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 hover:scale-110 transition-transform cursor-pointer">
            <span className="material-symbols-outlined text-2xl">receipt_long</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Bills</span>
          </button>
        </div>
      </div>
    </div>
  );
}
