import { useState } from "react";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

export function PregnancyTrackerScreen() {
  const navigate = useNavigate();
  const [week, setWeek] = useState(24);
  const [energy, setEnergy] = useState(3);
  const [pain, setPain] = useState(2);
  const [bleeding, setBleeding] = useState(false);
  const [nausea, setNausea] = useState(1);
  const [sleep, setSleep] = useState(4);

  const weeks = Array.from({ length: 8 }, (_, i) => week - 3 + i);
  const showAlert = bleeding || pain > 3;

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
        <h1 className="text-white text-2xl font-serif">Pregnancy Tracker</h1>
        <p className="text-white/80 text-sm mt-2">Week {week} of 40</p>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Weekly timeline */}
        <div className="px-6 py-6 overflow-x-auto">
          <div className="flex space-x-3 pb-2">
            {weeks.map((w) => (
              <button
                key={w}
                onClick={() => setWeek(w)}
                className={`flex-shrink-0 w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all active:scale-95 ${
                  w === week
                    ? "bg-[#C85C5C] text-white shadow-lg"
                    : "bg-white border border-[#F2B5B5] text-[#2D2D2D]"
                }`}
              >
                <div className="text-xs opacity-70">Week</div>
                <div className="text-lg">{w}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Alert banner */}
        {showAlert && (
          <div className="mx-6 mb-6 bg-[#C85C5C] rounded-2xl p-4 flex items-start space-x-3 text-white">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold mb-1">Attention needed</p>
              <p className="opacity-90">
                {bleeding
                  ? "Bleeding requires immediate medical attention. Please contact your healthcare provider."
                  : "Severe pain should be checked by a healthcare provider."}
              </p>
            </div>
          </div>
        )}

        {/* Input fields */}
        <div className="px-6 space-y-6">
          {/* Energy level */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">
              Energy level: <span className="text-[#C85C5C]">{energy}/5</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
            />
            <div className="flex justify-between text-xs text-[#2D2D2D]/60 mt-2">
              <span>Very low</span>
              <span>Very high</span>
            </div>
          </div>

          {/* Pain level */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">
              Pain level: <span className="text-[#C85C5C]">{pain}/5</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              value={pain}
              onChange={(e) => setPain(Number(e.target.value))}
              className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
            />
            <div className="flex justify-between text-xs text-[#2D2D2D]/60 mt-2">
              <span>None</span>
              <span>Severe</span>
            </div>
          </div>

          {/* Bleeding */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="flex items-center justify-between">
              <span className="text-[#2D2D2D]">Bleeding</span>
              <button
                onClick={() => setBleeding(!bleeding)}
                className={`w-14 h-8 rounded-full transition-all ${
                  bleeding ? "bg-[#C85C5C]" : "bg-[#F2B5B5]"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-sm transition-transform ${
                    bleeding ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </label>
          </div>

          {/* Nausea */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">
              Nausea: <span className="text-[#C85C5C]">{nausea}/5</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              value={nausea}
              onChange={(e) => setNausea(Number(e.target.value))}
              className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
            />
          </div>

          {/* Sleep quality */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30">
            <label className="block text-[#2D2D2D] mb-3">
              Sleep quality: <span className="text-[#C85C5C]">{sleep}/5</span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={sleep}
              onChange={(e) => setSleep(Number(e.target.value))}
              className="w-full h-2 bg-[#FAD4D4] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C85C5C]"
            />
          </div>

          {/* This week's tip */}
          <div className="bg-gradient-to-br from-[#F2B5B5] to-[#FAD4D4] rounded-3xl p-6">
            <h3 className="text-[#2D2D2D] mb-2">This week's tip</h3>
            <p className="text-[#2D2D2D]/80 text-sm leading-relaxed">
              Your baby's hearing is fully developed now! Try talking, singing, or playing gentle music to bond with your little one.
            </p>
          </div>
        </div>
      </div>

      <BottomNav currentPath="/pregnancy" />
    </div>
  );
}
