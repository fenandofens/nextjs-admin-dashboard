"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

function getErrorMessage(payload: unknown) {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof payload.error === "string"
  ) {
    return payload.error;
  }
  return "Demo sign-in failed. Check the local demo settings and try again.";
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setError("The local demo sign-in endpoint returned an invalid response.");
        return;
      }

      if (!response.ok) {
        setError(getErrorMessage(payload));
        return;
      }

      router.replace("/dashboard");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? `Could not reach local demo sign-in: ${requestError.message}`
          : "Could not reach local demo sign-in. Make sure the development server is running.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <label className="grid gap-1.5 text-sm font-medium text-[var(--fyne-primary-text)]">
        Email
        <input
          type="email"
          autoComplete="username"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 text-[var(--fyne-primary-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-[var(--fyne-primary-text)]">
        Password
        <input
          type="password"
          autoComplete="current-password"
          required
          maxLength={128}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 text-[var(--fyne-primary-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
        />
      </label>
      {error && <p role="alert" className="text-sm text-[var(--fyne-primary-text)]">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-11 w-full rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign in to demo"}
      </button>
    </form>
  );
}
