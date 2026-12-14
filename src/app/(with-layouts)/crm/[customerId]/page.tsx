import { notFound } from "next/navigation";
import { CustomerDetailView } from "@/features/portal/customer-detail-view";
import { customers } from "@/features/portal/data";

export default async function CustomerPage({ params }: { params: Promise<{ customerId: string }> }) {
  const { customerId } = await params;
  const customer = customers.find((item) => item.id === customerId);
  if (!customer) notFound();
  return <CustomerDetailView customer={customer} />;
}
