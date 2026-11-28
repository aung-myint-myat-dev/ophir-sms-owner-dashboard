import { companies } from "../../../Database/companies"
import { invoiceItems } from "../../../Database/invoiceItems";
import { invoices } from "../../../Database/invoices"

export async function getInvoices(searchKeyword = "", status = "all") {
  await new Promise((resolve) => setTimeout(resolve, 300)) // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return invoices
    .map((invoice) => {
      const companyName =
        companies.find((company) => company.id === invoice.company_id)?.name ?? "";

      return { ...invoice, companyName };
    })
    .filter((invoice) => {
      const matchesSearch = invoice.companyName
        .toLowerCase()
        .includes(searchKeyword.toLowerCase());

      const matchesStatus =
        status === "all" ||
        invoice.status.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesStatus;
    });
}


export async function findInvoiceById(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real API.

  /**
   * Implement API request here.
   */

  const invoice = invoices.find((invoice) => invoice.id === Number(id));

  if (!invoice) return null;

  const company = companies.find(
    (company) => company.id === invoice.company_id
  );

  const items = invoiceItems.filter(
    (item) => item.invoice_id === invoice.id
  );

  return {
    ...invoice,
    companyName: company?.name ?? "",
    items,
  };
}


export async function deleteInvoice(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)) // Remove when call real api request.

  /**
   * Implement api request here.
   */

  const index = invoices.findIndex((invoice) => invoice.id === id);

  if (index === -1) {
    throw new Error("No invoice found.")
  }

  invoices.splice(index, 1)
  return true
}