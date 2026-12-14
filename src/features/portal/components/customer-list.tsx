import Link from "next/link";
import { Badge } from "@/components/tailgrids/core/badge";
import { customers as sampleCustomers, type Customer } from "../data";
import { maskedPhone } from "../data";
import { SurfaceCard } from "./surface-card";

interface CustomerListProps {
  customers: Customer[];
}

export function CustomerList({ customers }: CustomerListProps) {
  return (
    <SurfaceCard className="overflow-hidden p-0">
      {customers.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <h2 className="font-semibold">No customers match those filters</h2>
          <p className="mt-2 text-sm text-[var(--fyne-secondary-text)]">Try another search or clear a filter.</p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--fyne-border)]">
          {customers.map((customer) => (
            <CustomerRow key={customer.id} customer={customer} />
          ))}
        </div>
      )}
    </SurfaceCard>
  );
}

function CustomerRow({ customer }: { customer: Customer }) {
  const isSampleCustomer = sampleCustomers.some((sample) => sample.id === customer.id);
  const className = "grid gap-3 px-4 py-4 sm:grid-cols-[minmax(180px,1fr)_minmax(180px,1fr)_180px]";
  const content = (
    <>
      <div>
        <p className="font-semibold">{customer.name}</p>
        <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">{maskedPhone(customer.phone)}</p>
      </div>
      <div>
        <p className="break-all text-sm">{customer.email || "No email provided"}</p>
        <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Source: {customer.source}</p>
      </div>
      <div className="flex flex-wrap items-start gap-2 sm:justify-end">
        {customer.tags.map((tag) => <Badge key={tag} color="gray" size="sm">{tag}</Badge>)}
      </div>
    </>
  );

  if (isSampleCustomer) {
    return (
      <Link href={`/crm/${customer.id}`} className={`${className} outline-none hover:bg-[var(--fyne-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--fyne-accent)]`}>
        {content}
      </Link>
    );
  }

  return (
    <div className={`${className} bg-[var(--fyne-surface)]`}>
      {content}
      <p className="text-xs text-[var(--fyne-secondary-text)] sm:col-span-3">Added in this preview; customer detail pages are available for the sample records.</p>
    </div>
  );
}
