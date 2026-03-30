import { Home, Activity, Apple, MessageCircle, User } from "lucide-react";
import { useNavigate } from "react-router";

interface BottomNavProps {
  currentPath: string;
}

export function BottomNav({ currentPath }: BottomNavProps) {
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: "Home", path: "/home" },
    { icon: Activity, label: "Tracker", path: "/pregnancy" },
    { icon: Apple, label: "Nutrition", path: "/nutrition" },
    { icon: MessageCircle, label: "Mood", path: "/mood" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#F2B5B5]/30 px-4 py-2 safe-area-inset-bottom">
      <div className="flex items-center justify-around max-w-[375px] mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center space-y-1 py-2 px-3 min-w-[60px] active:scale-95 transition-transform"
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? "text-[#C85C5C]" : "text-[#2D2D2D]/40"
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-xs ${
                  isActive ? "text-[#C85C5C]" : "text-[#2D2D2D]/40"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
