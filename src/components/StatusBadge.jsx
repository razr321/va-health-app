const styles = {
  Verified: "bg-green-100 text-va-green border-va-green",
  Active: "bg-green-100 text-va-green border-va-green",
  "Auto-updated": "bg-green-100 text-va-green border-va-green",
  "Unknown Period": "bg-amber-50 text-amber-600 border-amber-500",
  Inactive: "bg-gray-100 text-va-secondary border-va-border",
  Pending: "bg-gray-100 text-va-secondary border-va-border",
};

export default function StatusBadge({ label }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${styles[label] || styles.Pending}`}>
      {label}
    </span>
  );
}
