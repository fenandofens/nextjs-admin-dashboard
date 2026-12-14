"use client";

import { useMemo, useState } from "react";
import { PageHeading } from "./components/page-heading";
import { CustomerForm, type NewCustomer } from "./components/customer-form";
import { CrmFilters } from "./components/crm-filters";
import { CustomerList } from "./components/customer-list";
import { SurfaceCard } from "./components/surface-card";
import { customers as initialCustomers } from "./data";
import { downloadCustomersCsv } from "./export-csv";

export function CrmView() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [tag, setTag] = useState("all");
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);

  const sources = useMemo(
    () => [...new Set(customers.map((customer) => customer.source))].sort(),
    [customers],
  );
  const tags = useMemo(
    () => [...new Set(customers.flatMap((customer) => customer.tags))].sort(),
    [customers],
  );
  const filteredCustomers = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return customers
      .filter((customer) => {
        const searchable = `${customer.name} ${customer.phone} ${customer.email} ${customer.tags.join(" ")}`.toLocaleLowerCase();
        return (
          (!normalized || searchable.includes(normalized)) &&
          (source === "all" || customer.source === source) &&
          (tag === "all" || customer.tags.includes(tag))
        );
      })
      .sort((left, right) => Date.parse(right.lastContactAt) - Date.parse(left.lastContactAt));
  }, [customers, query, source, tag]);

  function addCustomer(customer: NewCustomer) {
    const now = new Date();
    setCustomers((current) => [{
      ...customer,
      id: `CUS-${now.getTime()}`,
      lastContact: "Just now",
      lastContactAt: now.toISOString(),
    }, ...current]);
    setIsAddingCustomer(false);
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading
        title="Customer CRM"
        description="Search customer history, follow-ups, and booking activity."
        action={
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setIsAddingCustomer((open) => !open)} className="min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
              {isAddingCustomer ? "Close form" : "Add customer"}
            </button>
            <button type="button" onClick={() => downloadCustomersCsv(filteredCustomers)} className="min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
              Export CSV
            </button>
          </div>
        }
      />

      {isAddingCustomer && <CustomerForm onSave={addCustomer} onCancel={() => setIsAddingCustomer(false)} />}

      <SurfaceCard className="p-4 sm:p-5">
        <CrmFilters
          query={query}
          source={source}
          tag={tag}
          sources={sources}
          tags={tags}
          onQueryChange={setQuery}
          onSourceChange={setSource}
          onTagChange={setTag}
        />
        <p className="mt-3 text-sm text-[var(--fyne-secondary-text)]" aria-live="polite">
          Showing {filteredCustomers.length} of {customers.length} customers
        </p>
      </SurfaceCard>

      <CustomerList customers={filteredCustomers} />
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Customer changes are not saved to a server yet.</p>
    </div>
  );
}
