"use client";

import { useState } from "react";
import type { Conversation } from "./data";
import { conversations as initialConversations } from "./data";
import { ConversationList } from "./components/conversation-list";
import { ConversationThread } from "./components/conversation-thread";
import { PageHeading } from "./components/page-heading";

export function InboxView() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? "");
  const [statusFilter, setStatusFilter] = useState<"all" | Conversation["status"]>("all");
  const active = conversations.find((conversation) => conversation.id === activeId);

  function selectConversation(id: string) {
    setActiveId(id);
    setConversations((current) => current.map((conversation) =>
      conversation.id === id ? { ...conversation, unread: 0 } : conversation,
    ));
  }

  function sendReply(conversationId: string, body: string) {
    const time = new Intl.DateTimeFormat("en-UG", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Kampala" }).format(new Date());
    setConversations((current) => current.map((conversation) =>
      conversation.id === conversationId
        ? {
            ...conversation,
            lastActivity: "Just now",
            messages: [...conversation.messages, { role: "staff", body, time }],
          }
        : conversation,
    ));
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading title="Inbox" description="Review open and escalated customer conversations." />
      <div className="grid min-w-0 gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ConversationList
          conversations={conversations}
          activeId={activeId}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onSelect={selectConversation}
        />
        {active ? (
          <ConversationThread conversation={active} onSend={sendReply} />
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-xl border border-[var(--fyne-border)] p-6 text-center text-sm text-[var(--fyne-secondary-text)]">
            Select a conversation to view its messages.
          </div>
        )}
      </div>
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Replies and unread counts are not saved to a server; realtime messaging will be connected with the chat service.</p>
    </div>
  );
}
