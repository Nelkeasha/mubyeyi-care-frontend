import { useState } from "react";
import { useNavigate } from "react-router";
import { Heart, Baby, User, ArrowLeft } from "lucide-react";

export function OnboardingScreen() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"pregnant" | "mother" | null>(null);
  const [age, setAge] = useState("");
  const [week, setWeek] = useState(12);

  const handleContinue = () => {
    navigate("/home");
  };

  return (
    <div className="h-full bg-[#FFF8F8] flex flex-col px-6 py-8 overflow-y-auto">
      {/* Back button */}
      <button
        onClick={() => navigate("/")}
        className="self-start mb-4 text-[#2D2D2D] active:scale-95 transition-transform"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="font-serif text-3xl text-[#2D2D2D] mb-2">Welcome!</h2>
        <p className="text-[#2D2D2D] opacity-70 text-sm">Let's personalize your experience</p>
      </div>

      {/* Illustrated figure */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <div className="w-32 h-32 bg-gradient-to-br from-[#F2B5B5] to-[#FAD4D4] rounded-full flex items-center justify-center">
            <User className="w-16 h-16 text-[#C85C5C]" strokeWidth={1.5} />
          </div>
          <Heart className="absolute -top-2 -right-2 w-8 h-8 text-[#C85C5C] fill-[#C85C5C]" />
        </div>
      </div>

      {/* Status selection */}
      <div className="mb-6">
        <label className="block text-[#2D2D2D] mb-3">Are you pregnant or a new mother?</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setStatus("pregnant")}
            className={`py-6 px-4 rounded-3xl border-2 transition-all active:scale-95 ${
              status === "pregnant"
                ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
            }`}
          >
            <Baby className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm">Pregnant</div>
          </button>
          <button
            onClick={() => setStatus("mother")}
            className={`py-6 px-4 rounded-3xl border-2 transition-all active:scale-95 ${
              status === "mother"
                ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
            }`}
          >
            <Heart className="w-8 h-8 mx-auto mb-2" />
            <div className="text-sm">New Mother</div>
          </button>
        </div>
      </div>

      {/* Age input */}
      <div className="mb-6">
        <label className="block text-[#2D2D2D] mb-2">Your age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
          className="w-full px-4 py-4 rounded-2xl bg-white border border-[#F2B5B5] text-[#2D2D2D] placeholder:text-[#2D2D2D]/40"
        />
      </div>

      {/* Pregnancy week slider (shown if pregnant) */}
      {status === "pregnant" && (
        <div className="mb-8">
          <label className="block text-[#2D2D2D] mb-3">
            Pregnancy week: <span className="text-[#C85C5C]">{week}</span>
          </label>
          <input
            type="range"
            min="1"
            max="42"
            value={week}
            onChange={(e) => setWeek(Number(e.target.value))}
            className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
          />
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={handleContinue}
        disabled={!status || !age}
        className="w-full bg-[#C85C5C] text-white rounded-full py-4 px-6 mt-auto disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E8898A] transition-all active:scale-95"
      >
        Continue
      </button>
    </div>
  );
}
