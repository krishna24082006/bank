import { useState } from "react";
import { ALL_PROFILES } from "./data";
import { UserProfile } from "./types";
import Header from "./components/Header";
import HomeDashboard from "./components/HomeDashboard";
import AICoach from "./components/AICoach";
import DiscoverMarketplace from "./components/DiscoverMarketplace";
import InsightsDashboard from "./components/InsightsDashboard";
import ProfileSettings from "./components/ProfileSettings";

export default function App() {
  const [profiles, setProfiles] = useState<UserProfile[]>(ALL_PROFILES);
  const [currentProfile, setCurrentProfile] = useState<UserProfile>(ALL_PROFILES[0]);
  const [activeTab, setActiveTab] = useState<string>("home");

  // Handler to update the profile inside our main lists
  const handleUpdateProfile = (updated: UserProfile) => {
    setCurrentProfile(updated);
    setProfiles((prev) =>
      prev.map((prof) => (prof.id === updated.id ? updated : prof))
    );
  };

  const handleProfileChange = (selected: UserProfile) => {
    setCurrentProfile(selected);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      {/* Top Header Navigation */}
      <Header
        currentProfile={currentProfile}
        allProfiles={profiles}
        onProfileChange={handleProfileChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Dashboard Screen Views */}
      <main className="flex-1 pb-24 md:pb-12">
        {activeTab === "home" && (
          <HomeDashboard profile={currentProfile} setActiveTab={setActiveTab} />
        )}
        {activeTab === "coach" && (
          <AICoach profile={currentProfile} />
        )}
        {activeTab === "discover" && (
          <DiscoverMarketplace profile={currentProfile} />
        )}
        {activeTab === "insights" && (
          <InsightsDashboard profile={currentProfile} />
        )}
        {activeTab === "profile" && (
          <ProfileSettings profile={currentProfile} onUpdateProfile={handleUpdateProfile} />
        )}
      </main>

      {/* Mobile-first Navigation Bottom-Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200/50 flex justify-around items-center px-2 z-50 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 py-1 transition-colors ${
            activeTab === "home" ? "text-blue-600 font-extrabold" : "text-slate-400"
          }`}
        >
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: activeTab === "home" ? "'FILL' 1" : "'FILL' 0" }}>
            home
          </span>
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <button
          onClick={() => setActiveTab("coach")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 py-1 transition-colors ${
            activeTab === "coach" ? "text-blue-600 font-extrabold" : "text-slate-400"
          }`}
        >
          <span className="material-symbols-outlined text-xl animate-bounce-slow" style={{ fontVariationSettings: activeTab === "coach" ? "'FILL' 1" : "'FILL' 0" }}>
            smart_toy
          </span>
          <span className="text-[10px] font-bold">AI Coach</span>
        </button>

        <button
          onClick={() => setActiveTab("discover")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 py-1 transition-colors ${
            activeTab === "discover" ? "text-blue-600 font-extrabold" : "text-slate-400"
          }`}
        >
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: activeTab === "discover" ? "'FILL' 1" : "'FILL' 0" }}>
            explore
          </span>
          <span className="text-[10px] font-bold">Discover</span>
        </button>

        <button
          onClick={() => setActiveTab("insights")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 py-1 transition-colors ${
            activeTab === "insights" ? "text-blue-600 font-extrabold" : "text-slate-400"
          }`}
        >
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: activeTab === "insights" ? "'FILL' 1" : "'FILL' 0" }}>
            analytics
          </span>
          <span className="text-[10px] font-bold">Insights</span>
        </button>

        <button
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 py-1 transition-colors ${
            activeTab === "profile" ? "text-blue-600 font-extrabold" : "text-slate-400"
          }`}
        >
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: activeTab === "profile" ? "'FILL' 1" : "'FILL' 0" }}>
            account_circle
          </span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </div>
  );
}
