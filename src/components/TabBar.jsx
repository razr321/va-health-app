import { NavLink } from "react-router-dom";
import { House, SquarePlus, FileText, Landmark } from "lucide-react";

const tabs = [
  { to: "/", icon: House, label: "Home" },
  { to: "/health", icon: SquarePlus, label: "Health" },
  { to: "/benefits", icon: FileText, label: "Benefits" },
  { to: "/payments", icon: Landmark, label: "Payments" },
];

export default function TabBar() {
  return (
    <nav className="flex items-center justify-around bg-white border-t border-va-border py-2 shrink-0">
      {tabs.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-xs font-semibold ${
              isActive ? "text-va-blue" : "text-va-tab-inactive"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
