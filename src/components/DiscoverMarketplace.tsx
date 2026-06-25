import { useState } from "react";
import { UserProfile } from "../types";
import { PRODUCTS_LIST, RECOMMENDATION_HISTORY } from "../data";

interface DiscoverProps {
  profile: UserProfile;
}

export default function DiscoverMarketplace({ profile }: DiscoverProps) {
  const [subTab, setSubTab] = useState<"marketplace" | "journey" | "hub">("marketplace");
  const [activeCategory, setActiveCategory] = useState("All Products");

  // ROI Calculator state
  const [investment, setInvestment] = useState(5000);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(8.4); // ESG Fund rate

  // Hub accept/reject actions
  const [primaryAccepted, setPrimaryAccepted] = useState<boolean | null>(null);
  const [activeHistoryFilter, setActiveHistoryFilter] = useState<"All" | "Accepted" | "Dismissed">("All");

  const calcROI = () => {
    // Standard compound interest formula: A = P(1 + r)^t
    const amount = investment * Math.pow(1 + rate / 100, years);
    return amount.toLocaleString(profile.id === "arjun" ? "en-IN" : "en-US", {
      maximumFractionDigits: 0,
    });
  };

  const categories = ["All Products", "High Yield", "Tax Shielded", "Protection", "ESG Focus"];

  const filteredProducts = activeCategory === "All Products"
    ? PRODUCTS_LIST
    : PRODUCTS_LIST.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-8 px-4">
      {/* Sub Tab Navigation */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setSubTab("marketplace")}
          className={`flex-1 py-3 text-center text-sm font-bold border-b-2 transition-all cursor-pointer ${
            subTab === "marketplace"
              ? "border-blue-600 text-blue-600 font-extrabold"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Marketplace
        </button>
        <button
          onClick={() => setSubTab("journey")}
          className={`flex-1 py-3 text-center text-sm font-bold border-b-2 transition-all cursor-pointer ${
            subTab === "journey"
              ? "border-blue-600 text-blue-600 font-extrabold"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Digital Maturity
        </button>
        <button
          onClick={() => setSubTab("hub")}
          className={`flex-1 py-3 text-center text-sm font-bold border-b-2 transition-all cursor-pointer ${
            subTab === "hub"
              ? "border-blue-600 text-blue-600 font-extrabold"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Recommendation Hub
        </button>
      </div>

      {/* 1. MARKETPLACE VIEW */}
      {subTab === "marketplace" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Header Search Banner */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                type="text"
                placeholder="Search products, goals, funds..."
                className="w-full bg-white border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
              />
            </div>
            <button className="flex items-center gap-2 border border-blue-600/30 text-blue-600 bg-blue-50/20 hover:bg-blue-50 hover:border-blue-600 font-bold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer w-full md:w-auto justify-center">
              <span className="material-symbols-outlined text-base">tune</span>
              Personalize Feed
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* ROI Calculator Card */}
            <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-6">
              <div>
                <h3 className="font-sans text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-600">calculate</span>
                  AI Compound ROI Calculator
                </h3>
                <p className="text-slate-400 text-xs font-semibold mt-1">Estimate your growth based on target yield and horizon timeline.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Initial Deposit ({profile.currency})</label>
                    <input
                      type="number"
                      value={investment}
                      onChange={(e) => setInvestment(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Target Interest Yield ({rate}%)</label>
                    <input
                      type="range"
                      min="2"
                      max="15"
                      step="0.1"
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>2% APY</span>
                      <span>15% APY</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Time Horizon ({years} years)</label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>1 Year</span>
                      <span>10 Years</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50/20 rounded-2xl border border-blue-100/40 p-6 flex flex-col items-center justify-center text-center">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Projected Asset Value</span>
                  <p className="text-3xl font-black text-blue-900 mb-2">
                    {profile.currency}{calcROI()}
                  </p>
                  <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                    By compounding monthly, your investment grows by <span className="text-emerald-600 font-bold">+{(Math.pow(1 + rate/100, years)*100 - 100).toFixed(0)}%</span> in total.
                  </p>
                </div>
              </div>
            </div>

            {/* AI Health Profile Card */}
            <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
              <div>
                <h3 className="font-sans text-base font-bold text-slate-700 mb-3">AI Financial Portrait</h3>
                <div className="p-4 rounded-2xl bg-teal-50/20 border border-teal-100/30 flex items-center gap-3">
                  <span className="material-symbols-outlined text-teal-600 text-2xl font-semibold">shield_with_heart</span>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">Risk Profile: Moderate</h4>
                    <p className="text-[10px] text-slate-400 font-bold">Optimized for stable capital growth.</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-50 mt-4 text-xs font-semibold text-slate-400 leading-relaxed">
                "We recommend reallocating underutilized cash to tax-advantaged accounts to bolster net savings."
              </div>
            </div>
          </div>

          {/* Categories / Filter Buttons */}
          <div className="flex overflow-x-auto hide-scrollbar gap-2.5 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200/50 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/50 shadow-sm premium-shadow group hover:border-blue-500/30 hover:shadow-md transition-all duration-300"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                  />
                  {prod.tag && (
                    <span className="absolute top-4 left-4 bg-blue-900 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                      {prod.tag}
                    </span>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1 shadow-md border border-slate-100">
                    <span className="material-symbols-outlined text-amber-500 text-xs font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[10px] font-extrabold text-slate-700">4.9</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-teal-600 font-extrabold uppercase tracking-widest">{prod.category}</span>
                      <h4 className="font-sans text-lg font-bold text-slate-800 mt-0.5">{prod.name}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 font-bold block uppercase tracking-wider">Est. Yield</span>
                      <span className="text-emerald-600 font-black text-sm">{prod.yield}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                    {prod.description}
                  </p>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-50 text-xs font-semibold">
                    <div className="text-slate-400">
                      MIN INVESTMENT: <span className="text-slate-700 font-extrabold">{prod.minInvestment}</span>
                    </div>
                    <button className="text-blue-600 font-extrabold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Invest Now <span className="material-symbols-outlined text-sm font-semibold">chevron_right</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow">
            <h3 className="font-sans text-base font-bold text-slate-800 mb-4">Compare Best Offers</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4 font-bold">Feature Name</th>
                    <th className="py-3 px-4 font-bold">Annual Yield</th>
                    <th className="py-3 px-4 font-bold">Risk Rating</th>
                    <th className="py-3 px-4 font-bold">Management Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-700">Equity Growth</td>
                    <td className="py-3 px-4 text-emerald-600 font-bold">12.4%</td>
                    <td className="py-3 px-4">
                      <span className="bg-red-50 text-red-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">High</span>
                    </td>
                    <td className="py-3 px-4">0.75%</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-700">Stable Bond</td>
                    <td className="py-3 px-4 text-emerald-600 font-bold">4.8%</td>
                    <td className="py-3 px-4">
                      <span className="bg-emerald-50 text-emerald-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Low</span>
                    </td>
                    <td className="py-3 px-4">0.25%</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-700">Hybrid Max</td>
                    <td className="py-3 px-4 text-emerald-600 font-bold">8.2%</td>
                    <td className="py-3 px-4">
                      <span className="bg-amber-50 text-amber-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Moderate</span>
                    </td>
                    <td className="py-3 px-4">0.45%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. DIGITAL JOURNEY VIEW */}
      {subTab === "journey" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Maturity Score */}
            <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-sans text-base font-bold text-slate-700">Digital Maturity Score</h3>
                  <span className="text-blue-600 font-extrabold text-sm">{profile.advisorMaturityScore}% Complete</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full mb-4 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${profile.advisorMaturityScore}%` }}
                  ></div>
                </div>
                <p className="text-slate-800 font-bold text-sm">{profile.maturityLevel}</p>
                <p className="text-slate-400 font-semibold text-xs mt-1">Unlock high-level portfolio modeling tools by activating remaining services.</p>
              </div>

              {/* Checklist / chips */}
              <div className="flex flex-wrap gap-2.5 mt-6">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                  UPI Ready
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                  Paperless KYC
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-blue-50 text-blue-600 border border-blue-100/50">
                  <span className="material-symbols-outlined text-sm font-bold">sync</span>
                  Investments Active
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-slate-50 text-slate-400 border border-dashed border-slate-200">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Insurance Locked
                </div>
              </div>
            </div>

            {/* Why Lumina Mutual Funds list */}
            <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col gap-4">
              <h4 className="font-bold text-slate-800 text-sm">Why Lumina Mutual Funds?</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 text-xs font-semibold text-slate-500">
                  <span className="material-symbols-outlined text-emerald-500 text-base font-bold">check</span>
                  Zero commission setup
                </li>
                <li className="flex gap-2 text-xs font-semibold text-slate-500">
                  <span className="material-symbols-outlined text-emerald-500 text-base font-bold">check</span>
                  AI automated portfolio rebalancing
                </li>
                <li className="flex gap-2 text-xs font-semibold text-slate-500">
                  <span className="material-symbols-outlined text-emerald-500 text-base font-bold">check</span>
                  Goal-based cash flow tracking
                </li>
                <li className="flex gap-2 text-xs font-semibold text-slate-500">
                  <span className="material-symbols-outlined text-emerald-500 text-base font-bold">check</span>
                  Dynamic tax optimization scans
                </li>
              </ul>
            </div>
          </div>

          {/* Curated for You Group */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/50 shadow-sm premium-shadow flex flex-col md:flex-row">
            <div className="p-8 md:w-1/2 space-y-4">
              <span className="bg-teal-50 text-teal-600 border border-teal-100 text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
                Curated For You
              </span>
              <h3 className="font-sans text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">
                Smart Mutual Fund Portfolios
              </h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Unlock high yield growth curated uniquely to match your goals, savings trajectory, and localized tax-bracket structures.
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-3">
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVpxLFerkvj7B2a9bJHjOCJl_QaM-hKaFy5owrbcY0kS8t5nFi2Q0UVd-DwCFt1WuO6oWtj_Ebkr2LQFyBjSyWDOMB6mdwYji_YYPKe15mPkU1hzru9FatGrgwExPFYMKwaqaAbDIjpFC_CFO2oFbmbj3Mg845M5GzK_YPG9waI6NiyebXpVXVsqh0D4fIZgn7yfsZqCkf27oswuLl5-9qZj4BQn_jhQ6l38XU7EMnCZ9rrTqugKEi23XAb8uW8-85-C_bnI9k0pE" alt="Avatar" referrerPolicy="no-referrer" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDECPSd0FF_y08lI3cObg2Y6N1gqXJ7c25WQaQjHDgsLB9nrKvxdrTn0XOdDikCdMUAMpVquLEeed_3fhdnt-Z9s-A6WHQKS3SQUWWmwo7k1_zpSu91gzjR66Ad7_-QmSXVjvwyYIAe483WgD6QbkasgyXQpMQdPAufF3ZKUVwLiBVpmNTEum30PMZXde8fdcLgTvIjh5yhrNvONHNGDNfgHmaZMjDBmaFfTTMMCdoeHRsccJPM_BGbdDsq8DdJFrMOoOyaQudZbsU" alt="Avatar" referrerPolicy="no-referrer" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOM7sX32Qq-G5Xe64HnF5lXC_jZ10GqSTZrvKYkCNpsTotfgFrhhHU02O8vbMJYSWbD2fv-U72-MyEJeQ7xhVEBhJ8_eEHSrFFXhAcMYIMhXNejsxqymgDrT505AqhFOK5wGjbPBsyYE4LhyXYMQehRgdTUInvRvlczCrxT5dUpREGgpl-pyD_BTgeBOVud7uwZmMSEYajjr0w8zg5gmJSobYV7fedfX4ZADU1tEEfMzF5qwnCunay_5JR4BZzg7nA5Bnup1CJ00M" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <span className="text-xs font-bold text-slate-500">
                  +12,400 users invested this week
                </span>
              </div>
              
              <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                Explore SIPs
              </button>
            </div>
            
            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVppC1KODfXCwBDmf8UZYHgeMA20OTTaTwGb78M7FFAgt6Lb1LJK4oa5mfaCTz8gZopFUOlC2y3q_MwUT0l2aQgDjl1OgbQmUio60mno57f75xhIhEzPAzWpma5ChBKy9DGz7bWN82ooR1WkhYHWAyTsG7xrI3cMhIn3RPiVs7BmnbY94LPqY8c_c9va9e-ZfbyGaPI6GjiKFtkIF_mbtz0doVR6LQi0MMWZ_MsGg820W3pezIEbhbxkb_NTqbv0qzdkECdeaY4h8"
                alt="Mutual Funds Visualization"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Secondary Quick-Setup Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm flex items-center justify-between premium-shadow group hover:border-blue-500/30 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-100/60 text-blue-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base">Instant UPI Setup</h4>
                  <p className="text-slate-400 font-semibold text-xs">Configure swift paperless bank transfers</p>
                </div>
              </div>
              <button className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer">
                Enable Now
              </button>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/50 shadow-sm flex items-center justify-between premium-shadow group hover:border-teal-500/30 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-teal-100/60 text-teal-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">health_and_safety</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base">Wellness Insurance</h4>
                  <p className="text-slate-400 font-semibold text-xs">Affordable comprehensive health packages</p>
                </div>
              </div>
              <button className="text-xs bg-teal-50 text-teal-600 hover:bg-teal-600 hover:text-white font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer">
                View Plans
              </button>
            </div>
          </div>

          {/* Educational Articles List */}
          <section className="space-y-4">
            <h3 className="font-sans text-base font-bold text-slate-800 px-1">Level Up Your Knowledge</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/50 shadow-sm premium-shadow group hover:shadow-md transition-all">
                <div className="h-32 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWHm1JWf6Rzn0UBvAoxot7gwX9_At4WF1cMtqXXzORY9fNlphGb-3igNamp8F1PLFvWc3qRSapb2XexcI6ls7Y56qUJso7uVh35onxi9Ckt5DhlqyZIJjeJzAWbgpkCMn--0Zi04tCoHxSOVTajCh3hF1nzyB2m1_ZE8CehiWXcxY30gbITqYIMJuNLSeIuqEhDJ5pLrjHLkRXi2mLHZGhvy8c1yy3hF6JpbxzK2oxXV1rKY7K27DMnFmcMm53n69bZTv7tzZ6a2s"
                    alt="UPI Security"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest">Security</span>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight hover:text-blue-600 cursor-pointer">How to secure your UPI transactions</h4>
                  <p className="text-[11px] text-slate-400 font-medium">Protect your personal identifier PINs from common social scams.</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/50 shadow-sm premium-shadow group hover:shadow-md transition-all">
                <div className="h-32 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoA5zKKJHRJlZSPcq0F_nD_zObyW7FiEUTAL5Z_nWbjRcjr1zGEphHdubEiHQhYhDQa7wMKL8JSwAPXfRNtseIO7x0SaT8S5tCtqHrO7bRyIz3bqom3VjbzW2KEnKG4BGHdsD7hOokwJ42TrNKv5Qdl0TxKaFHITq7S5b_1drVZEE6vVj29uPfjERZpBb6YmET8PFeKmGpSXVN7gMihsUVCj4m_uSkZVodLYivA56WaiEFSz9XkYPQv_k_8YfoaeZXLLLCCeSJdpk"
                    alt="Compounding"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[9px] font-bold text-teal-600 uppercase tracking-widest">Investments</span>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight hover:text-teal-600 cursor-pointer">SIP vs Lumpsum: Which is better?</h4>
                  <p className="text-[11px] text-slate-400 font-medium">Analyze cost-averaging advantages versus lump-sum entries.</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/50 shadow-sm premium-shadow group hover:shadow-md transition-all">
                <div className="h-32 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoyykLbvfKsCx79gcd82UiTndyvMy8W29Tp7JtvgyRdvxjCncEHzCrgrE5vi91g94BjsFcRghueiIjQeIAIbmFRWUH_4ujTZQs7xNbekxOda9s09OlVR56HxO2nvcvSq5rSoxUGTVoXIpiHdTIyek_3763wvpxRTsdxkCnfGDa_JoH9Oj7cASfMEOtbZwUu88Jg2O0w2PnSxlFYixhgmH6ZETE5LN3JqAD2oDxNiDOa2KtMJtfCPq_kHJ7VHPMBGLtaHTKW18qPts"
                    alt="Insurance"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">Insurance</span>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight hover:text-amber-600 cursor-pointer">Why you need Insurance early</h4>
                  <p className="text-[11px] text-slate-400 font-medium">Secure the lowest possible monthly premiums with zero health exclusions.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 3. RECOMMENDATION HUB */}
      {subTab === "hub" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Active AI Engine Banner */}
          <div className="p-4 bg-teal-500/10 border border-teal-500/20 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
              <span className="text-xs font-black text-teal-700 tracking-wider uppercase">Lumina AI Recommendation Engine Active</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400">SYNCED RECENTLY</span>
          </div>

          {/* Primary Career Event Proposal */}
          {primaryAccepted === null ? (
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm relative overflow-hidden border-l-4 border-l-blue-600 premium-shadow">
              <div className="flex items-center gap-2 text-blue-600 font-bold mb-3">
                <span className="material-symbols-outlined font-semibold">celebration</span>
                <span className="text-xs uppercase tracking-wider">Life Event Detected: New Career Milestone (AI Confidence: 98%)</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-2 leading-tight">Optimize Your Tax-Advantaged Growth</h3>
              <p className="text-slate-500 text-sm font-semibold mb-6 max-w-2xl leading-relaxed">
                Based on your recent recurring income bump, we recommend allocating <span className="text-blue-600 font-extrabold">{profile.currency}2,400 monthly</span> to tax-advantaged portfolios.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-blue-50/10 border border-blue-100/30 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Est. 5yr Gain</span>
                  <span className="text-base font-black text-slate-800">+{profile.currency}14,250</span>
                </div>
                <div className="p-4 bg-teal-50/10 border border-teal-100/30 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Tax Savings</span>
                  <span className="text-base font-black text-slate-800">{profile.currency}1,200/yr</span>
                </div>
                <div className="p-4 bg-amber-50/10 border border-amber-100/30 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Risk Horizon</span>
                  <span className="text-base font-black text-slate-800">Conservative</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setPrimaryAccepted(true)}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 transition-all cursor-pointer"
                >
                  Accept & Allocate
                </button>
                <button
                  onClick={() => setPrimaryAccepted(false)}
                  className="border border-slate-200 text-slate-400 hover:text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-3xl flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-emerald-600 text-4xl mb-2">check_circle</span>
              <h3 className="font-bold text-emerald-800 text-base">Allocation Successful</h3>
              <p className="text-emerald-700 text-xs font-semibold mt-1">
                {primaryAccepted ? "Successfully added $2,400 to your recurring tax-advantaged portfolio. Directing transfer details now!" : "Opportunity deferred. We'll monitor other tax efficiency strategies."}
              </p>
              <button
                onClick={() => setPrimaryAccepted(null)}
                className="text-xs text-blue-600 hover:underline mt-4 font-bold"
              >
                Reset Offer
              </button>
            </div>
          )}

          {/* Secondary Predictions list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex justify-between items-center group hover:border-blue-500/20 transition-all">
              <div className="space-y-1">
                <span className="text-[10px] text-amber-600 font-extrabold uppercase">84% Match</span>
                <h4 className="font-bold text-slate-800 text-sm">Home Protection Gap</h4>
                <p className="text-xs text-slate-400 font-semibold">Your asset pool leaves 16% mortgage risk unhedged.</p>
              </div>
              <button className="text-xs text-blue-600 font-bold border border-slate-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 px-4 py-2 rounded-xl transition-all">
                Review Coverage
              </button>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex justify-between items-center group hover:border-teal-500/20 transition-all">
              <div className="space-y-1">
                <span className="text-[10px] text-teal-600 font-extrabold uppercase">92% Match</span>
                <h4 className="font-bold text-slate-800 text-sm">Rate Optimization</h4>
                <p className="text-xs text-slate-400 font-semibold">Convert outstanding checking balances to term fixed rates.</p>
              </div>
              <button className="text-xs text-teal-600 font-bold border border-slate-200 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 px-4 py-2 rounded-xl transition-all">
                Apply Offer
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Timeline Action History */}
            <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-sans text-base font-bold text-slate-800">Action History</h3>
                <div className="flex gap-2">
                  {(["All", "Accepted", "Dismissed"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveHistoryFilter(filter)}
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                        activeHistoryFilter === filter
                          ? "bg-slate-100 text-slate-800"
                          : "text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {RECOMMENDATION_HISTORY.filter(
                  (item) => activeHistoryFilter === "All" || item.status === activeHistoryFilter
                ).map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <span className="material-symbols-outlined text-slate-400 mt-0.5">
                      {item.icon === "check_circle" ? "check_circle" : item.icon === "visibility_off" ? "visibility_off" : "bolt"}
                    </span>
                    <div className="flex-1 space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-700">
                        <span>{item.title}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{item.date}</span>
                      </div>
                      <p className="text-slate-400 font-semibold leading-relaxed">{item.description}</p>
                      <span className="text-[10px] font-bold text-emerald-600">{item.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Impact Stats */}
            <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow flex flex-col justify-between">
              <h4 className="font-bold text-slate-800 text-sm mb-4">AI Impact Dashboard</h4>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Acceptance Rate:</span>
                  <span className="text-blue-600 font-bold">76%</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Total Value Unlocked:</span>
                  <span className="text-slate-800 font-extrabold">{profile.currency}3,842</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Lumina Learning Index:</span>
                  <span className="text-slate-800 font-extrabold">Advanced</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-2.5 rounded-xl text-xs border border-slate-200/40 transition-colors">
                Recalibrate AI Goals
              </button>
            </div>
          </div>

          {/* Coaching preference prompt */}
          <div className="p-6 bg-slate-50/60 rounded-3xl border border-dashed border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-bold text-slate-700 text-sm">Is there a life change you haven't mentioned?</h4>
              <p className="text-xs text-slate-400 font-semibold">Tell your coach about marriages, real estate deals, or career milestones.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSubTab("journey")}
                className="text-xs font-bold text-blue-600 border border-slate-200 hover:bg-blue-50/10 px-4 py-2.5 rounded-xl transition-all"
              >
                Update Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
