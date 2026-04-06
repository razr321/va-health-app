import PriorityBadge from "./PriorityBadge";

const catColors = {
  General: "bg-va-green text-white",
  Medical: "bg-va-link text-white",
  Administrative: "bg-va-blue text-white",
  "Follow-up": "bg-amber-500 text-white",
  Feedback: "bg-purple-500 text-white",
};

export default function NoteCard({ note }) {
  return (
    <div className="bg-white border border-va-border rounded-lg p-4 mb-3">
      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${catColors[note.category] || catColors.General}`}>
          {note.category}
        </span>
        <PriorityBadge priority={note.priority} />
      </div>
      <p className="text-sm text-va-dark leading-relaxed">{note.text}</p>
      <p className="text-xs text-va-secondary mt-2">
        {note.date ? `${note.date} · ` : ""}Added by {note.author}
      </p>
    </div>
  );
}
