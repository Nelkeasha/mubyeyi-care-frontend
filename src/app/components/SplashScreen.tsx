import { useNavigate } from "react-router";
import { Heart, Leaf } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-gradient-to-br from-[#F2B5B5] via-[#FFF8F8] to-[#FAD4D4] flex flex-col items-center justify-between px-6 py-12 relative overflow-hidden">
      {/* Decorative botanical elements */}
      <div className="absolute top-8 right-8 opacity-20">
        <Leaf className="w-24 h-24 text-[#2D2D2D]" strokeWidth={1} />
      </div>
      <div className="absolute bottom-20 left-8 opacity-20 rotate-180">
        <Leaf className="w-20 h-20 text-[#2D2D2D]" strokeWidth={1} />
      </div>

      {/* Logo and branding */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <Heart className="w-20 h-20 text-[#C85C5C] fill-[#C85C5C]" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#E8898A] rounded-full" />
        </div>

        <div className="text-center space-y-3">
          <h1 className="font-serif text-4xl text-[#2D2D2D] tracking-wide">
            MubyeyiCare
          </h1>
          <p className="text-[#2D2D2D] text-base max-w-[280px] opacity-80">
            Your health companion, from pregnancy to 5 years
          </p>
        </div>
      </div>

      {/* Language selector */}
      <div className="w-full space-y-6">
        <div className="text-center text-sm text-[#2D2D2D] opacity-70 mb-4">
          Select your language / Hitamo ururimi
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-white/80 backdrop-blur-sm rounded-full py-4 px-6 flex items-center justify-center space-x-3 border border-[#F2B5B5] hover:bg-white transition-all active:scale-95"
          >
            <span className="text-2xl">🇷🇼</span>
            <span className="text-[#2D2D2D]">Kinyarwanda</span>
          </button>

          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-white/80 backdrop-blur-sm rounded-full py-4 px-6 flex items-center justify-center space-x-3 border border-[#F2B5B5] hover:bg-white transition-all active:scale-95"
          >
            <span className="text-2xl">🇬🇧</span>
            <span className="text-[#2D2D2D]">English</span>
          </button>

          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-white/80 backdrop-blur-sm rounded-full py-4 px-6 flex items-center justify-center space-x-3 border border-[#F2B5B5] hover:bg-white transition-all active:scale-95"
          >
            <span className="text-2xl">🇫🇷</span>
            <span className="text-[#2D2D2D]">Français</span>
          </button>
        </div>
      </div>
    </div>
  );
}
