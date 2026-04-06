export default function ChatBubble({ role, text, time }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
          isUser
            ? "bg-va-link text-white rounded-br-md"
            : "bg-va-light text-va-dark rounded-bl-md"
        }`}
      >
        <div className="text-sm whitespace-pre-wrap leading-relaxed">
          {text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
            i % 2 === 1 ? (
              <strong key={i}>{part}</strong>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </div>
        {time && (
          <p className={`text-[10px] mt-1 ${isUser ? "text-blue-100" : "text-va-secondary"}`}>
            {time}
          </p>
        )}
      </div>
    </div>
  );
}
