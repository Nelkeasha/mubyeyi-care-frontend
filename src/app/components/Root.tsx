import { Outlet } from "react-router";

export function Root() {
  return (
    <div className="min-h-screen bg-[#FFF8F8] flex items-center justify-center">
      <div className="w-full max-w-[375px] h-[812px] bg-[#FFF8F8] relative overflow-hidden shadow-2xl">
        <Outlet />
      </div>
    </div>
  );
}
