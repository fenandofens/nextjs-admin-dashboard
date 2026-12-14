"use client";

import { useState, type FormEvent } from "react";
import type { Conversation } from "../data";
import { SurfaceCard } from "./surface-card";

interface ConversationThreadProps {
  conversation: Conversation;
  onSend: (conversationId: string, body: string) => void;
}

export function ConversationThread({ conversation, onSend }: ConversationThreadProps) {
  const [draft, setDraft] = useState("");

  function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;
    onSend(conversation.id, body);
    setDraft("");
  }

  return (
    <SurfaceCard className="flex min-h-[32rem] min-w-0 flex-col p-4 sm:p-5">
      <div className="border-b border-[var(--fyne-border)] pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="font-semibold">{conversation.customer}</h2>
            <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">{conversation.topic}</p>
          </div>
          <span className="rounded-lg border border-[var(--fyne-border)] px-2.5 py-1 text-xs capitalize">{conversation.status}</span>
        </div>
      </div>
      <ol className="flex-1 space-y-3 overflow-y-auto py-5" aria-label={`Messages with ${conversation.customer}`} aria-live="polite">
        {conversation.messages.map((message, index) => {
          const isCustomer = message.role === "customer";
          return (
            <li key={`${message.time}-${index}`} className={isCustomer ? "mr-6 sm:mr-10" : "ml-6 text-right sm:ml-10"}>
              <p className={`inline-block max-w-full break-words rounded-xl px-4 py-3 text-left text-sm leading-6 ${isCustomer ? "bg-[var(--fyne-surface)] shadow-[var(--fyne-raised-shadow)]" : "bg-[var(--fyne-accent)] text-[var(--fyne-button-text)]"}`}>{message.body}</p>
              <p className="mt-1 text-xs capitalize text-[var(--fyne-secondary-text)]">{message.role} · {message.time}</p>
            </li>
          );
        })}
      </ol>
      <form className="flex items-end gap-2 border-t border-[var(--fyne-border)] pt-4" onSubmit={submitReply}>
        <label className="min-w-0 flex-1">
          <span className="sr-only">Reply to {conversation.customer}</span>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={1000}
            rows={2}
            placeholder="Write a reply"
            className="min-h-11 w-full resize-y rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 py-2 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
          />
        </label>
        <button type="submit" disabled={!draft.trim()} className="min-h-11 shrink-0 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">Send</button>
      </form>
    </SurfaceCard>
  );
}
