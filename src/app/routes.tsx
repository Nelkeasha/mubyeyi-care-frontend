import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { HomeScreen } from "./components/HomeScreen";
import { MoodCheckScreen } from "./components/MoodCheckScreen";
import { PregnancyTrackerScreen } from "./components/PregnancyTrackerScreen";
import { ChildHealthScreen } from "./components/ChildHealthScreen";
import { NutritionScreen } from "./components/NutritionScreen";
import { PremiumScreen } from "./components/PremiumScreen";
import { ProfileScreen } from "./components/ProfileScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SplashScreen },
      { path: "onboarding", Component: OnboardingScreen },
      { path: "home", Component: HomeScreen },
      { path: "mood", Component: MoodCheckScreen },
      { path: "pregnancy", Component: PregnancyTrackerScreen },
      { path: "child-health", Component: ChildHealthScreen },
      { path: "nutrition", Component: NutritionScreen },
      { path: "premium", Component: PremiumScreen },
      { path: "profile", Component: ProfileScreen },
    ],
  },
]);
