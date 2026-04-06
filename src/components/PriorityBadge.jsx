const colors = {
  HIGH: "bg-red-100 text-va-red border-va-red",
  MEDIUM: "bg-amber-50 text-amber-600 border-amber-500",
  LOW: "bg-green-50 text-va-green border-va-green",
};

export default function PriorityBadge({ priority }) {
  return (
    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${colors[priority] || colors.LOW}`}>
      {priority}
    </span>
  );
}
