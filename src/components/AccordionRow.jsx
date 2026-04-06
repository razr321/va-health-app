import { Plus, Minus } from "lucide-react";

export default function AccordionRow({ title, subtitle, expanded, onToggle, children }) {
  return (
    <div className="border-b border-va-border">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3"
      >
        <div>
          <p className="font-bold text-va-dark text-base">{title}</p>
          {subtitle && <p className="text-sm text-va-secondary">{subtitle}</p>}
        </div>
        {expanded ? (
          <Minus size={20} className="text-va-secondary shrink-0" />
        ) : (
          <Plus size={20} className="text-va-secondary shrink-0" />
        )}
      </button>
      {expanded && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}
