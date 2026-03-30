import { Heart, Baby, Apple, MessageCircle, User, Home, Activity, LogOut } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

export function HomeScreen() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  return (
    <div className="h-full bg-[#FFF8F8] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#F2B5B5] to-[#E8898A] px-6 pt-12 pb-8 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl font-serif">Muraho, Marie! 🌸</h1>
            <p className="text-white/80 text-sm mt-1">Week 24 of your journey</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleLogout}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all active:scale-95"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5 text-white" />
            </button>
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Pregnancy progress ring */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
          <div className="flex items-center space-x-4">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(24 / 40) * 226} 226`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-lg">60%</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-white">Your baby is the size of a corn</h3>
              <p className="text-white/70 text-sm mt-1">About 30cm long</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick access cards */}
      <div className="flex-1 px-6 py-6 overflow-y-auto pb-24">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => navigate("/pregnancy")}
            className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-[#FAD4D4] rounded-2xl flex items-center justify-center mb-3">
              <Baby className="w-6 h-6 text-[#C85C5C]" />
            </div>
            <h3 className="text-[#2D2D2D] text-sm">Pregnancy Tracker</h3>
          </button>

          <button
            onClick={() => navigate("/child-health")}
            className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-[#FAD4D4] rounded-2xl flex items-center justify-center mb-3">
              <Activity className="w-6 h-6 text-[#C85C5C]" />
            </div>
            <h3 className="text-[#2D2D2D] text-sm">Child Health</h3>
          </button>

          <button
            onClick={() => navigate("/nutrition")}
            className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-[#FAD4D4] rounded-2xl flex items-center justify-center mb-3">
              <Apple className="w-6 h-6 text-[#C85C5C]" />
            </div>
            <h3 className="text-[#2D2D2D] text-sm">Nutrition Guide</h3>
          </button>

          <button
            onClick={() => navigate("/mood")}
            className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-[#FAD4D4] rounded-2xl flex items-center justify-center mb-3">
              <MessageCircle className="w-6 h-6 text-[#C85C5C]" />
            </div>
            <h3 className="text-[#2D2D2D] text-sm">Mental Health</h3>
          </button>
        </div>

        {/* Today's tip */}
        <div className="bg-gradient-to-br from-[#C85C5C] to-[#E8898A] rounded-3xl p-6 text-white">
          <div className="flex items-start space-x-3">
            <Heart className="w-6 h-6 flex-shrink-0 mt-1 fill-white" />
            <div>
              <h3 className="mb-2">Today's tip</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Stay hydrated! Drink at least 8 glasses of water daily to support your baby's development and maintain your energy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav currentPath="/home" />
    </div>
  );
}
