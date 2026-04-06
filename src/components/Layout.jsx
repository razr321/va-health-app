import { Outlet } from "react-router-dom";
import TabBar from "./TabBar";

export default function Layout() {
  return (
    <div className="mx-auto max-w-[430px] h-full flex flex-col bg-white relative">
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
      <TabBar />
    </div>
  );
}
