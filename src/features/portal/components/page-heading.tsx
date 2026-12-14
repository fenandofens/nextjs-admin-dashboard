import type { ReactNode } from "react";

interface PageHeadingProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeading({ title, description, action }: PageHeadingProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-sm font-medium text-[var(--fyne-secondary-text)]">Chef James</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--fyne-primary-text)] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--fyne-secondary-text)]">
          {description}
        </p>
      </div>
      {action}
    </header>
  );
}
