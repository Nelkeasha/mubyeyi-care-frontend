import { useState } from "react";
import { Heart, Wind, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

type Mood = "happy" | "sad" | "stressed" | "fearful" | null;
type Situation = "planned" | "unplanned" | "distress" | null;

export function MoodCheckScreen() {
  const navigate = useNavigate();
  const [mood, setMood] = useState<Mood>(null);
  const [situation, setSituation] = useState<Situation>(null);
  const [showResponse, setShowResponse] = useState(false);

  const moods = [
    { id: "happy", emoji: "😊", label: "Happy" },
    { id: "sad", emoji: "😢", label: "Sad" },
    { id: "stressed", emoji: "😟", label: "Stressed" },
    { id: "fearful", emoji: "😨", label: "Fearful" },
  ];

  const handleMoodSelect = (selectedMood: Mood) => {
    setMood(selectedMood);
    setShowResponse(true);
  };

  const getResponseMessage = () => {
    if (mood === "happy") {
      return "We're so glad you're feeling good today! Keep nurturing yourself and your baby.";
    }
    if (mood === "sad" || mood === "fearful") {
      return "It's okay to feel this way. You're not alone. Would you like to try a breathing exercise or talk to a specialist?";
    }
    if (mood === "stressed") {
      return "Stress is normal during pregnancy. Let's take a moment together to breathe and relax.";
    }
    return "";
  };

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
        <h1 className="text-white text-2xl font-serif">How are you feeling?</h1>
        <p className="text-white/80 text-sm mt-2">Your emotions matter</p>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto pb-24">
        {/* Mood selector */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-4">Select your mood today</label>
          <div className="grid grid-cols-2 gap-4">
            {moods.map((moodOption) => (
              <button
                key={moodOption.id}
                onClick={() => handleMoodSelect(moodOption.id as Mood)}
                className={`py-8 px-4 rounded-3xl border-2 transition-all active:scale-95 ${
                  mood === moodOption.id
                    ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                    : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
                }`}
              >
                <div className="text-4xl mb-2">{moodOption.emoji}</div>
                <div className="text-sm">{moodOption.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Response area */}
        {showResponse && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F2B5B5]/30 mb-6 animate-[fadeIn_0.3s_ease-in]">
            <div className="flex items-start space-x-3 mb-4">
              <Heart className="w-6 h-6 text-[#C85C5C] flex-shrink-0 mt-1 fill-[#C85C5C]" />
              <p className="text-[#2D2D2D] leading-relaxed">{getResponseMessage()}</p>
            </div>

            {/* Breathing exercise button */}
            <button className="w-full bg-gradient-to-br from-[#F2B5B5] to-[#FAD4D4] rounded-2xl py-4 px-6 flex items-center justify-center space-x-3 hover:shadow-md transition-all active:scale-95">
              <Wind className="w-5 h-5 text-[#2D2D2D]" />
              <span className="text-[#2D2D2D]">Try Breathing Exercise</span>
            </button>
          </div>
        )}

        {/* Situation assessment */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-4">About your pregnancy</label>
          <div className="space-y-3">
            <button
              onClick={() => setSituation("planned")}
              className={`w-full py-4 px-6 rounded-2xl border-2 transition-all text-left active:scale-95 ${
                situation === "planned"
                  ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                  : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-xl">💝</div>
                <span>Planned pregnancy</span>
              </div>
            </button>

            <button
              onClick={() => setSituation("unplanned")}
              className={`w-full py-4 px-6 rounded-2xl border-2 transition-all text-left active:scale-95 ${
                situation === "unplanned"
                  ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                  : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-xl">🤔</div>
                <span>Unplanned, but okay</span>
              </div>
            </button>

            <button
              onClick={() => setSituation("distress")}
              className={`w-full py-4 px-6 rounded-2xl border-2 transition-all text-left active:scale-95 ${
                situation === "distress"
                  ? "bg-[#C85C5C] border-[#C85C5C] text-white"
                  : "bg-white border-[#F2B5B5] text-[#2D2D2D]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-xl">😔</div>
                <span>I need support</span>
              </div>
            </button>
          </div>
        </div>

        {/* Support CTA */}
        {situation === "distress" && (
          <div className="bg-gradient-to-br from-[#C85C5C] to-[#E8898A] rounded-3xl p-6 text-white">
            <h3 className="mb-2">You're not alone</h3>
            <p className="text-white/90 text-sm mb-4 leading-relaxed">
              We're here to support you. Connect with a specialist who can help you through this journey.
            </p>
            <button
              onClick={() => navigate("/premium")}
              className="w-full bg-white text-[#C85C5C] rounded-2xl py-3 px-6 hover:bg-white/90 transition-all active:scale-95"
            >
              Talk to a Specialist
            </button>
          </div>
        )}
      </div>

      <BottomNav currentPath="/mood" />
    </div>
  );
}
