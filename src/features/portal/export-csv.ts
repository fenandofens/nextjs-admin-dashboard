import type { Customer } from "./data";

function csvCell(value: string) {
  const safeValue = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safeValue.replaceAll('"', '""')}"`;
}

export function downloadCustomersCsv(customers: Customer[]) {
  const rows = [
    ["Name", "Phone", "Email", "Source", "Tags", "Last contact"],
    ...customers.map((customer) => [
      customer.name,
      customer.phone,
      customer.email,
      customer.source,
      customer.tags.join(", "),
      customer.lastContact,
    ]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "fyne-portal-customers.csv";
  link.click();
  URL.revokeObjectURL(url);
}
