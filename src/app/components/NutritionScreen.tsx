import { useState } from "react";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "./BottomNav";

type Tab = "mother" | "baby0-6" | "baby6-12" | "toddler1-3" | "child3-5";

export function NutritionScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("mother");
  const [showMalnutritionAlert, setShowMalnutritionAlert] = useState(false);

  const tabs = [
    { id: "mother", label: "Mother" },
    { id: "baby0-6", label: "0-6m" },
    { id: "baby6-12", label: "6-12m" },
    { id: "toddler1-3", label: "1-3y" },
    { id: "child3-5", label: "3-5y" },
  ];

  const nutritionData: Record<Tab, { title: string; foods: { name: string; emoji: string; benefit: string }[] }> = {
    mother: {
      title: "Nutrition for Pregnant & Nursing Mothers",
      foods: [
        { name: "Beans & Legumes", emoji: "🫘", benefit: "Rich in protein and iron" },
        { name: "Eggs", emoji: "🥚", benefit: "Complete protein source" },
        { name: "Leafy Greens", emoji: "🥬", benefit: "Folate and calcium" },
        { name: "Sweet Potatoes", emoji: "🍠", benefit: "Vitamin A and fiber" },
        { name: "Milk & Dairy", emoji: "🥛", benefit: "Calcium for bones" },
        { name: "Fruits", emoji: "🍌", benefit: "Vitamins and energy" },
      ],
    },
    "baby0-6": {
      title: "0-6 Months: Exclusive Breastfeeding",
      foods: [
        { name: "Breast Milk Only", emoji: "🤱", benefit: "All nutrients baby needs" },
        { name: "On Demand", emoji: "⏰", benefit: "Feed 8-12 times per day" },
        { name: "Clean Water", emoji: "💧", benefit: "For mother's hydration" },
      ],
    },
    "baby6-12": {
      title: "6-12 Months: First Foods",
      foods: [
        { name: "Porridge", emoji: "🥣", benefit: "Energy and iron fortified" },
        { name: "Mashed Beans", emoji: "🫘", benefit: "Protein and minerals" },
        { name: "Mashed Avocado", emoji: "🥑", benefit: "Healthy fats" },
        { name: "Mashed Banana", emoji: "🍌", benefit: "Easy to digest" },
        { name: "Egg Yolk", emoji: "🥚", benefit: "Iron and protein" },
        { name: "Continue Breastfeeding", emoji: "🤱", benefit: "Still primary nutrition" },
      ],
    },
    "toddler1-3": {
      title: "1-3 Years: Family Foods",
      foods: [
        { name: "Rice & Ugali", emoji: "🍚", benefit: "Energy from grains" },
        { name: "Meat & Fish", emoji: "🐟", benefit: "Protein and iron" },
        { name: "Vegetables", emoji: "🥕", benefit: "Vitamins and fiber" },
        { name: "Fruits", emoji: "🍎", benefit: "Natural sugars and vitamins" },
        { name: "Eggs", emoji: "🥚", benefit: "Complete nutrition" },
        { name: "Milk", emoji: "🥛", benefit: "Calcium for growth" },
      ],
    },
    "child3-5": {
      title: "3-5 Years: Balanced Diet",
      foods: [
        { name: "Whole Grains", emoji: "🌾", benefit: "Energy and fiber" },
        { name: "Protein Foods", emoji: "🍗", benefit: "Growth and development" },
        { name: "Colorful Vegetables", emoji: "🥦", benefit: "Vitamins A, C, K" },
        { name: "Fresh Fruits", emoji: "🍊", benefit: "Immune support" },
        { name: "Nuts & Seeds", emoji: "🥜", benefit: "Healthy fats and protein" },
        { name: "Dairy Products", emoji: "🧀", benefit: "Strong bones and teeth" },
      ],
    },
  };

  const currentData = nutritionData[activeTab];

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
        <h1 className="text-white text-2xl font-serif">Nutrition Guide</h1>
        <p className="text-white/80 text-sm mt-2">Healthy eating for you and baby</p>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Tab bar */}
        <div className="px-4 py-4 overflow-x-auto">
          <div className="flex space-x-2 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full transition-all text-sm active:scale-95 ${
                  activeTab === tab.id
                    ? "bg-[#C85C5C] text-white"
                    : "bg-white border border-[#F2B5B5] text-[#2D2D2D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Malnutrition alert */}
        {showMalnutritionAlert && (
          <div className="mx-6 mb-4 bg-[#C85C5C] rounded-2xl p-4 flex items-start space-x-3 text-white">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm flex-1">
              <p className="font-semibold mb-1">Malnutrition Risk Detected</p>
              <p className="opacity-90 mb-2">
                Your child may not be getting enough nutrients. Please consult a healthcare provider.
              </p>
              <button
                onClick={() => navigate("/premium")}
                className="text-white underline text-xs"
              >
                Talk to a Nutritionist →
              </button>
            </div>
            <button
              onClick={() => setShowMalnutritionAlert(false)}
              className="text-white/80 text-xl leading-none"
            >
              ×
            </button>
          </div>
        )}

        {/* Content area */}
        <div className="flex-1 overflow-y-auto pb-24 px-6">
          <h2 className="text-[#2D2D2D] text-lg mb-4">{currentData.title}</h2>

          {/* Food cards */}
          <div className="grid grid-cols-2 gap-4">
            {currentData.foods.map((food, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-5 shadow-sm border border-[#F2B5B5]/30 hover:shadow-md transition-all"
              >
                <div className="text-4xl mb-3 text-center">{food.emoji}</div>
                <h3 className="text-[#2D2D2D] text-sm mb-1.5 text-center">{food.name}</h3>
                <p className="text-[#2D2D2D]/70 text-xs text-center leading-snug">{food.benefit}</p>
              </div>
            ))}
          </div>

          {/* Quick tips */}
          <div className="mt-6 bg-gradient-to-br from-[#F2B5B5] to-[#FAD4D4] rounded-3xl p-6">
            <h3 className="text-[#2D2D2D] mb-3">Quick Tips</h3>
            <ul className="space-y-2 text-[#2D2D2D]/80 text-sm">
              <li className="flex items-start space-x-2">
                <span className="text-[#C85C5C] mt-1">•</span>
                <span>Eat a variety of foods from all food groups daily</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#C85C5C] mt-1">•</span>
                <span>Drink plenty of clean water throughout the day</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#C85C5C] mt-1">•</span>
                <span>Wash hands before preparing and eating food</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#C85C5C] mt-1">•</span>
                <span>Cook food thoroughly to prevent illness</span>
              </li>
            </ul>
          </div>

          {/* Risk assessment button */}
          <button
            onClick={() => setShowMalnutritionAlert(true)}
            className="w-full mt-4 bg-white border-2 border-[#C85C5C] text-[#C85C5C] rounded-full py-4 px-6 hover:bg-[#C85C5C] hover:text-white transition-all active:scale-95"
          >
            Check Malnutrition Risk
          </button>
        </div>
      </div>

      <BottomNav currentPath="/nutrition" />
    </div>
  );
}
