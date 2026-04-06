export default function ShowHideButton({ shown, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full bg-va-link text-white text-center py-3 rounded-md font-bold text-base mt-2"
    >
      {shown ? "Hide" : "Show"}
    </button>
  );
}
