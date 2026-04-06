import { X } from "lucide-react";

export default function Modal({ title, onClose, headerColor = "bg-va-link", children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative w-full max-w-[430px] max-h-[85vh] bg-white rounded-t-2xl overflow-hidden flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`${headerColor} text-white flex items-center justify-between px-4 py-3 shrink-0`}>
          <span className="font-bold text-base">{title}</span>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}
