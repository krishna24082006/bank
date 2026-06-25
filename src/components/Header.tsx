import { UserProfile } from "../types";

interface HeaderProps {
  currentProfile: UserProfile;
  allProfiles: UserProfile[];
  onProfileChange: (profile: UserProfile) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({
  currentProfile,
  allProfiles,
  onProfileChange,
  activeTab,
  setActiveTab,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm flex justify-between items-center px-4 md:px-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md">
          <span className="material-symbols-outlined font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
            bubble_chart
          </span>
        </div>
        <span className="font-sans text-xl md:text-2xl font-bold tracking-tight text-blue-900">
          Lumina Bank
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-6">
        <button
          onClick={() => setActiveTab("home")}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "home"
              ? "text-blue-600 bg-blue-50/80"
              : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveTab("coach")}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "coach"
              ? "text-blue-600 bg-blue-50/80"
              : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
          }`}
        >
          AI Coach
        </button>
        <button
          onClick={() => setActiveTab("discover")}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "discover"
              ? "text-blue-600 bg-blue-50/80"
              : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
          }`}
        >
          Discover
        </button>
        <button
          onClick={() => setActiveTab("insights")}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "insights"
              ? "text-blue-600 bg-blue-50/80"
              : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
          }`}
        >
          Insights
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "profile"
              ? "text-blue-600 bg-blue-50/80"
              : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
          }`}
        >
          Profile
        </button>
      </nav>

      {/* Interactive Profile Switcher */}
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-slate-400 font-medium leading-tight">Switch Profile</p>
          <p className="text-sm font-semibold text-slate-700 leading-tight">
            {currentProfile.name}
          </p>
        </div>
        <div className="relative group">
          <button className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500/30 hover:border-blue-500 transition-all focus:outline-none flex items-center justify-center bg-slate-100">
            <img
              className="w-full h-full object-cover"
              src={currentProfile.avatar}
              alt={currentProfile.name}
              referrerPolicy="no-referrer"
            />
          </button>
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block hover:block z-50">
            <div className="px-4 py-2 border-b border-slate-50">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Account</p>
            </div>
            {allProfiles.map((profile) => (
              <button
                key={profile.id}
                onClick={() => onProfileChange(profile)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-blue-50/40 transition-colors ${
                  profile.id === currentProfile.id ? "bg-blue-50/20 text-blue-600 font-semibold" : "text-slate-700"
                }`}
              >
                <img
                  className="w-8 h-8 rounded-full object-cover"
                  src={profile.avatar}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-[10px] text-slate-400">{profile.tier}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
