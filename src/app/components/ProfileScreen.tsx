import { LogOut, User, Bell, Globe, Heart, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

export function ProfileScreen() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  return (
    <div className="h-full bg-[#FFF8F8] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#F2B5B5] to-[#E8898A] px-6 pt-12 pb-20 rounded-b-[2rem]">
        <h1 className="text-white text-2xl font-serif">Profile</h1>
        <p className="text-white/80 text-sm mt-2">Manage your account</p>
      </div>

      {/* Profile card - overlaps header */}
      <div className="-mt-12 px-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#F2B5B5]/30">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#F2B5B5] to-[#FAD4D4] rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-[#C85C5C]" />
            </div>
            <div>
              <h2 className="text-[#2D2D2D] text-lg">Marie Uwase</h2>
              <p className="text-[#2D2D2D]/60 text-sm">marie@example.com</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-[#F2B5B5]/30">
            <div className="text-center flex-1">
              <div className="text-[#C85C5C] text-xl">24</div>
              <div className="text-[#2D2D2D]/60 text-xs mt-1">Weeks</div>
            </div>
            <div className="w-px h-8 bg-[#F2B5B5]/30" />
            <div className="text-center flex-1">
              <div className="text-[#C85C5C] text-xl">16</div>
              <div className="text-[#2D2D2D]/60 text-xs mt-1">Weeks Left</div>
            </div>
            <div className="w-px h-8 bg-[#F2B5B5]/30" />
            <div className="text-center flex-1">
              <div className="text-[#C85C5C] text-xl">32</div>
              <div className="text-[#2D2D2D]/60 text-xs mt-1">Check-ins</div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings options */}
      <div className="flex-1 px-6 py-6 overflow-y-auto pb-24">
        <div className="space-y-3">
          <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FAD4D4] rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-[#C85C5C]" />
              </div>
              <span className="text-[#2D2D2D]">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#2D2D2D]/40" />
          </button>

          <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FAD4D4] rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#C85C5C]" />
              </div>
              <span className="text-[#2D2D2D]">Language</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[#2D2D2D]/60 text-sm">English</span>
              <ChevronRight className="w-5 h-5 text-[#2D2D2D]/40" />
            </div>
          </button>

          <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FAD4D4] rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-[#C85C5C]" />
              </div>
              <span className="text-[#2D2D2D]">Pregnancy Details</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#2D2D2D]/40" />
          </button>

          <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all active:scale-95">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FAD4D4] rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-[#C85C5C]" />
              </div>
              <span className="text-[#2D2D2D]">Edit Profile</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#2D2D2D]/40" />
          </button>
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-gradient-to-br from-[#C85C5C] to-[#E8898A] text-white rounded-full py-4 px-6 flex items-center justify-center space-x-3 hover:shadow-md transition-all active:scale-95"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>

        {/* App info */}
        <div className="mt-6 text-center">
          <p className="text-[#2D2D2D]/40 text-xs">MubyeyiCare v1.0</p>
          <p className="text-[#2D2D2D]/40 text-xs mt-1">
            Your health companion, from pregnancy to 5 years
          </p>
        </div>
      </div>

      <BottomNav currentPath="/profile" />
    </div>
  );
}
