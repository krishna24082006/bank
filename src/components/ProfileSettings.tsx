import React, { useState } from "react";
import { UserProfile, FinancialGoal } from "../types";

interface ProfileSettingsProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
}

export default function ProfileSettings({ profile, onUpdateProfile }: ProfileSettingsProps) {
  // Goals State
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState(10000);
  const [newGoalCurrent, setNewGoalCurrent] = useState(1000);

  // Preference states
  const [language, setLanguage] = useState(profile.preferences.language);
  const [pushAlerts, setPushAlerts] = useState(profile.preferences.pushAlerts);
  const [emailDigest, setEmailDigest] = useState(profile.preferences.emailWeeklyDigest);
  const [predictiveInsights, setPredictiveInsights] = useState(profile.preferences.predictiveInsights);
  const [riskProfiling, setRiskProfiling] = useState(profile.preferences.riskProfiling);

  // Security checkboxes
  const [biometrics, setBiometrics] = useState(true);
  const [mfa, setMfa] = useState(true);

  const [notified, setNotified] = useState(false);

  const handleSaveChanges = () => {
    const updated: UserProfile = {
      ...profile,
      preferences: {
        language,
        pushAlerts,
        emailWeeklyDigest: emailDigest,
        predictiveInsights,
        riskProfiling,
      },
    };
    onUpdateProfile(updated);
    setNotified(true);
    setTimeout(() => setNotified(false), 3000);
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalName.trim() || newGoalTarget <= 0) return;

    const newGoal: FinancialGoal = {
      id: `g-${Date.now()}`,
      name: newGoalName,
      target: newGoalTarget,
      current: Math.min(newGoalCurrent, newGoalTarget),
    };

    const updated: UserProfile = {
      ...profile,
      goals: [...profile.goals, newGoal],
    };

    onUpdateProfile(updated);
    setShowGoalModal(false);
    setNewGoalName("");
  };

  const handleDeleteGoal = (id: string) => {
    const updated: UserProfile = {
      ...profile,
      goals: profile.goals.filter((g) => g.id !== id),
    };
    onUpdateProfile(updated);
  };

  const formatCurrency = (val: number) => {
    return profile.currency + val.toLocaleString(profile.id === "arjun" ? "en-IN" : "en-US");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-8 px-4 animate-in fade-in duration-300">
      
      {/* Banner success toast */}
      {notified && (
        <div className="p-4 bg-emerald-500 text-white rounded-2xl flex items-center gap-3 shadow-lg font-bold text-xs md:text-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="material-symbols-outlined font-semibold">check_circle</span>
          Account and AI Coach personalization preferences saved successfully.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Info Left Panel */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm text-center premium-shadow">
            <div className="relative w-28 h-28 mx-auto mb-4">
              <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-pulse"></div>
              <img
                className="absolute inset-1 w-26 h-26 rounded-full object-cover border-2 border-blue-600"
                src={profile.avatar}
                alt={profile.name}
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                <span className="material-symbols-outlined text-[10px] font-bold">verified</span>
              </span>
            </div>
            
            <h2 className="font-sans text-xl font-black text-slate-800 leading-tight">
              {profile.name}
            </h2>
            <span className="text-[10px] font-extrabold uppercase bg-blue-50 text-blue-600 border border-blue-100/50 px-3 py-1.5 rounded-full inline-block mt-2 tracking-wider">
              {profile.tier}
            </span>
            
            <p className="text-slate-400 font-semibold text-xs mt-3 leading-relaxed">
              Member since {profile.memberSince} • Coach Status Active
            </p>
          </div>

          {/* AI Coach Personalization switches */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-4">
            <h3 className="font-sans text-sm font-bold text-slate-800 flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-600">psychology</span>
              Coach Personalization
            </h3>
            
            <div className="space-y-4 pt-1">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Predictive Spending</span>
                  <span className="text-[10px] text-slate-400 font-semibold leading-tight">Forecasting subscription cash outflows.</span>
                </div>
                <button
                  onClick={() => setPredictiveInsights(!predictiveInsights)}
                  className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                    predictiveInsights ? "bg-teal-600" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                      predictiveInsights ? "right-1" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Investment Risk Profiling</span>
                  <span className="text-[10px] text-slate-400 font-semibold leading-tight">AI automated asset classification filters.</span>
                </div>
                <button
                  onClick={() => setRiskProfiling(!riskProfiling)}
                  className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                    riskProfiling ? "bg-teal-600" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                      riskProfiling ? "right-1" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Configurations Right Panel */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Goals Tracker Settings */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-5">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-sans text-base font-bold text-slate-800">Financial Goals</h3>
                <p className="text-slate-400 text-xs font-semibold">Active wealth tracking allocations.</p>
              </div>
              <button
                onClick={() => setShowGoalModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-sm"
              >
                + New Goal
              </button>
            </div>

            <div className="space-y-4">
              {profile.goals.map((g) => (
                <div key={g.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <div className="flex-1 pr-4">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{g.name}</span>
                      <span>
                        {formatCurrency(g.current)} / <span className="text-slate-400 font-normal">{formatCurrency(g.target)}</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all"
                        style={{ width: `${Math.min(100, (g.current / g.target) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteGoal(g.id)}
                    className="text-slate-400 hover:text-red-500 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account Preferences settings */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-5">
            <h3 className="font-sans text-base font-bold text-slate-800">Account Preferences</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/60 p-3 rounded-xl text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="en">English (US)</option>
                  <option value="en-IN">English (India)</option>
                  <option value="es">Español (ES)</option>
                  <option value="fr">Français (FR)</option>
                </select>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">Push Notifications</span>
                    <span className="text-[10px] text-slate-400 font-semibold leading-tight">Instant budget breach sound alerts.</span>
                  </div>
                  <button
                    onClick={() => setPushAlerts(!pushAlerts)}
                    className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                      pushAlerts ? "bg-blue-600" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                        pushAlerts ? "right-1" : "left-1"
                      }`}
                    ></span>
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">Weekly Email Digest</span>
                    <span className="text-[10px] text-slate-400 font-semibold leading-tight">PDF consumption summaries on Mondays.</span>
                  </div>
                  <button
                    onClick={() => setEmailDigest(!emailDigest)}
                    className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                      emailDigest ? "bg-blue-600" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                        emailDigest ? "right-1" : "left-1"
                      }`}
                    ></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Security and linked credentials */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm premium-shadow space-y-4">
            <h3 className="font-sans text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">lock_open</span>
              Security & Privacy
            </h3>

            <div className="divide-y divide-slate-100">
              <div className="flex justify-between items-center py-3">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Biometric Authentication</span>
                  <span className="text-[10px] text-slate-400 font-semibold">Allow scanning biometric facial structures for login.</span>
                </div>
                <button
                  onClick={() => setBiometrics(!biometrics)}
                  className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                    biometrics ? "bg-blue-600" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                      biometrics ? "right-1" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>

              <div className="flex justify-between items-center py-3">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Two-Factor Authentication (MFA)</span>
                  <span className="text-[10px] text-slate-400 font-semibold">Secure setup with authenticator dynamic PIN entries.</span>
                </div>
                <button
                  onClick={() => setMfa(!mfa)}
                  className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${
                    mfa ? "bg-blue-600" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${
                      mfa ? "right-1" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => alert("All ongoing mobile active sessions terminated securely.")}
              className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs cursor-pointer"
            >
              Log Out All Devices
            </button>
            <button
              onClick={handleSaveChanges}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-md"
            >
              Save Changes
            </button>
          </div>

        </div>
      </div>

      {/* Goal Creator Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleAddGoal}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200"
          >
            <button
              type="button"
              onClick={() => setShowGoalModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              <span className="material-symbols-outlined font-semibold">close</span>
            </button>
            
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">flag</span>
              Create New Savings Goal
            </h3>
            <p className="text-slate-400 text-xs font-semibold mb-6">Allocate standard savings metrics dynamically to watch capital compile.</p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Goal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Car Downpayment"
                  value={newGoalName}
                  onChange={(e) => setNewGoalName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Amount ({profile.currency})</label>
                <input
                  type="number"
                  required
                  min="100"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Balance ({profile.currency})</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={newGoalCurrent}
                  onChange={(e) => setNewGoalCurrent(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg active:scale-95"
                >
                  Create Goal
                </button>
                <button
                  type="button"
                  onClick={() => setShowGoalModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
