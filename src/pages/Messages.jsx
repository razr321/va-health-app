import { useState } from "react";
import { ChevronRight } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import { inboxMessages } from "../data/mockData";

export default function Messages() {
  const [tab, setTab] = useState("Folders");

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-3">Messages</h1>
      <div className="px-4 mb-3">
        <button
          onClick={() => alert("This is a mock")}
          className="w-full bg-va-link text-white py-3 rounded-md font-bold text-base"
        >
          Start new message
        </button>
      </div>
      <SegmentedControl options={["Inbox", "Folders"]} active={tab} onChange={setTab} />

      {tab === "Folders" ? (
        <div>
          <h3 className="text-lg font-bold text-va-dark px-4 mb-2">Folders</h3>
          {["Trash", "Drafts", "Sent"].map((folder) => (
            <button
              key={folder}
              onClick={() => alert("This is a mock")}
              className="w-full flex items-center justify-between px-4 py-4 border-b border-va-border"
            >
              <span className="text-base text-va-dark">{folder}</span>
              <ChevronRight size={20} className="text-va-link" />
            </button>
          ))}
        </div>
      ) : (
        <div>
          {inboxMessages.map((msg, i) => (
            <button
              key={i}
              onClick={() => alert("This is a mock")}
              className="w-full text-left px-4 py-4 border-b border-va-border"
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-bold text-va-dark text-sm">{msg.sender}</span>
                <span className="text-xs text-va-secondary">{msg.date}</span>
              </div>
              <p className="text-sm font-semibold text-va-dark">{msg.subject}</p>
              <p className="text-sm text-va-secondary line-clamp-1 mt-0.5">{msg.preview}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
