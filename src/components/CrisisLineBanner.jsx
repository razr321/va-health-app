export default function CrisisLineBanner() {
  return (
    <button
      onClick={() => alert("This is a mock")}
      className="w-full bg-va-red text-white text-center py-3 px-4 rounded-lg font-semibold text-base"
    >
      Talk to the Veterans Crisis Line now
    </button>
  );
}
