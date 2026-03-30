import { useState } from "react";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

type FeedingStatus = "good" | "poor" | null;
type CryingStatus = "normal" | "excessive" | "weak" | null;
type ActivityStatus = "active" | "lethargic" | null;
type AppearanceStatus = "healthy" | "pale" | "jaundiced" | null;

export function ChildHealthScreen() {
  const navigate = useNavigate();
  const [ageMonths, setAgeMonths] = useState(6);
  const [feeding, setFeeding] = useState<FeedingStatus>("good");
  const [crying, setCrying] = useState<CryingStatus>("normal");
  const [activity, setActivity] = useState<ActivityStatus>("active");
  const [appearance, setAppearance] = useState<AppearanceStatus>("healthy");
  const [temperature, setTemperature] = useState(36.8);

  const getHealthStatus = () => {
    if (
      feeding === "poor" ||
      crying === "weak" ||
      activity === "lethargic" ||
      appearance !== "healthy" ||
      temperature > 38
    ) {
      return { color: "#C85C5C", text: "Needs attention", emoji: "⚠️" };
    }
    if (crying === "excessive" || temperature > 37.5) {
      return { color: "#E8898A", text: "Monitor closely", emoji: "👀" };
    }
    return { color: "#F2B5B5", text: "Healthy", emoji: "✅" };
  };

  const status = getHealthStatus();

  return (
    <div className="h-full bg-[#FFF8F8] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#F2B5B5] to-[#E8898A] px-6 pt-12 pb-8 rounded-b-[2rem]">
        <button
          onClick={() => navigate("/home")}
          className="mb-4 text-white active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white text-2xl font-serif">Child Health</h1>
        <p className="text-white/80 text-sm mt-2">Track your baby's wellbeing (0-5 years)</p>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Age selector */}
        <div className="px-6 py-6">
          <label className="block text-[#2D2D2D] mb-3">
            Child's age: <span className="text-[#C85C5C]">{ageMonths} months</span>
          </label>
          <input
            type="range"
            min="0"
            max="60"
            value={ageMonths}
            onChange={(e) => setAgeMonths(Number(e.target.value))}
            className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
          />
          <div className="flex justify-between text-xs text-[#2D2D2D]/60 mt-2">
            <span>0m</span>
            <span>5y</span>
          </div>
        </div>

        {/* Health status indicator */}
        <div className="mx-6 mb-6 rounded-3xl p-6 shadow-sm border" style={{ backgroundColor: status.color + "20", borderColor: status.color + "40" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{status.emoji}</div>
              <div>
                <h3 className="text-[#2D2D2D]">Overall Status</h3>
                <p className="text-sm" style={{ color: status.color }}>
                  {status.text}
                </p>
              </div>
            </div>
            <TrendingUp className="w-6 h-6" style={{ color: status.color }} />
          </div>
        </div>

        {/* Observation toggles */}
        <div className="px-6 space-y-4">
          {/* Feeding */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">Feeding</label>
            <div className="flex space-x-3">
              <button
                onClick={() => setFeeding("good")}
                className={`flex-1 py-3 px-4 rounded-2xl transition-all active:scale-95 ${
                  feeding === "good"
                    ? "bg-[#F2B5B5] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Good
              </button>
              <button
                onClick={() => setFeeding("poor")}
                className={`flex-1 py-3 px-4 rounded-2xl transition-all active:scale-95 ${
                  feeding === "poor"
                    ? "bg-[#C85C5C] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Poor
              </button>
            </div>
          </div>

          {/* Crying */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">Crying</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setCrying("normal")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  crying === "normal"
                    ? "bg-[#F2B5B5] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => setCrying("excessive")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  crying === "excessive"
                    ? "bg-[#E8898A] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Excessive
              </button>
              <button
                onClick={() => setCrying("weak")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  crying === "weak"
                    ? "bg-[#C85C5C] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Weak
              </button>
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">Activity Level</label>
            <div className="flex space-x-3">
              <button
                onClick={() => setActivity("active")}
                className={`flex-1 py-3 px-4 rounded-2xl transition-all active:scale-95 ${
                  activity === "active"
                    ? "bg-[#F2B5B5] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setActivity("lethargic")}
                className={`flex-1 py-3 px-4 rounded-2xl transition-all active:scale-95 ${
                  activity === "lethargic"
                    ? "bg-[#C85C5C] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Lethargic
              </button>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">Appearance</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setAppearance("healthy")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  appearance === "healthy"
                    ? "bg-[#F2B5B5] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Healthy
              </button>
              <button
                onClick={() => setAppearance("pale")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  appearance === "pale"
                    ? "bg-[#C85C5C] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Pale
              </button>
              <button
                onClick={() => setAppearance("jaundiced")}
                className={`flex-1 py-3 px-3 rounded-2xl text-sm transition-all active:scale-95 ${
                  appearance === "jaundiced"
                    ? "bg-[#C85C5C] text-white"
                    : "bg-[#FAD4D4] text-[#2D2D2D]"
                }`}
              >
                Jaundiced
              </button>
            </div>
          </div>

          {/* Temperature */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">
              Temperature: <span className="text-[#C85C5C]">{temperature.toFixed(1)}°C</span>
            </label>
            <input
              type="range"
              min="35"
              max="40"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
            />
            <div className="flex justify-between text-xs text-[#2D2D2D]/60 mt-2">
              <span>35°C</span>
              <span>Normal: 36.5-37.5°C</span>
              <span>40°C</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav currentPath="/child-health" />
    </div>
  );
}
