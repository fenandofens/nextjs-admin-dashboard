import { Badge } from "@/components/tailgrids/core/badge";
import type { Conversation } from "../data";
import { SurfaceCard } from "./surface-card";

interface ConversationListProps {
  conversations: Conversation[];
  activeId: string;
  statusFilter: "all" | Conversation["status"];
  onStatusFilterChange: (status: "all" | Conversation["status"]) => void;
  onSelect: (id: string) => void;
}

export function ConversationList({
  conversations,
  activeId,
  statusFilter,
  onStatusFilterChange,
  onSelect,
}: ConversationListProps) {
  const filtered = conversations.filter((conversation) =>
    statusFilter === "all" || conversation.status === statusFilter,
  );

  return (
    <SurfaceCard className="overflow-hidden p-0">
      <div className="flex gap-2 border-b border-[var(--fyne-border)] p-3" role="group" aria-label="Filter conversations">
        {(["all", "open", "escalated"] as const).map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={statusFilter === filter}
            onClick={() => onStatusFilterChange(filter)}
            className={`min-h-9 rounded-lg px-3 text-xs font-semibold capitalize outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] ${statusFilter === filter ? "bg-[var(--fyne-accent)] text-[var(--fyne-button-text)]" : "hover:bg-[var(--fyne-surface)]"}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="max-h-[34rem] divide-y divide-[var(--fyne-border)] overflow-y-auto">
        {filtered.map((conversation) => (
          <button
            key={conversation.id}
            type="button"
            onClick={() => onSelect(conversation.id)}
            aria-pressed={activeId === conversation.id}
            className="w-full px-4 py-4 text-left outline-none hover:bg-[var(--fyne-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--fyne-accent)]"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold">{conversation.customer}</p>
              <div className="flex shrink-0 items-center gap-2">
                {conversation.unread > 0 && <Badge color="gray" size="sm">{conversation.unread} unread</Badge>}
                {conversation.status === "escalated" && <Badge color="error" size="sm">Escalated</Badge>}
              </div>
            </div>
            <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">{conversation.topic}</p>
            <p className="mt-2 text-xs text-[var(--fyne-secondary-text)]">{conversation.lastActivity}</p>
          </button>
        ))}
        {filtered.length === 0 && <p className="px-4 py-8 text-center text-sm text-[var(--fyne-secondary-text)]">No conversations in this view.</p>}
      </div>
    </SurfaceCard>
  );
}
