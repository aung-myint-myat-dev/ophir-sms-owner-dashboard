import { useEffect, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import AdminLayout from "../../Layouts/AdminLayout";
import useInvoiceDetail from "./hooks/use-invoice-detail";
import { formatCurrency, formatDate } from "../../lib/utils";
import Badge from "../../Components/Ui/Badge";
import Button from "../../Components/Ui/Button";
import { BiPencil, BiPrinter } from "react-icons/bi";
import InvoiceFormModal from "./components/invoice-form-modal";
import { contracts } from "../../Database/contracts";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [editOpen, setEditOpen] = useState(false);
  const {
    invoice,
    loading,
    refetch,
  } = useInvoiceDetail(id);

  const contract = contracts.find((item) => Number(item.id) === Number(invoice?.contract_id));


  /**
   * Page Breadcrumb Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Invoices", href: "/admin/invoices" },
      { label: invoice?.invoice_number ?? 'Detail' }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs, invoice])

  if (loading) {
    return <p>Loading...</p>
  }

  if (!invoice) {
    return <p>No Invoice</p>
  }

  return (
    <>
      <div className="space-y-8">

        <InvoiceFormModal open={editOpen} onClose={() => setEditOpen(false)} mode="edit" invoice={invoice} contract={contract} school={invoice.school} onSaved={refetch} />

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {invoice.invoice_number}
              </h2>
              <Badge className="capitalize">{invoice.status}</Badge>
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Invoice details and payment information
            </p>
          </div>

          <div className="flex gap-2">
            {invoice.paymentSummary?.outstanding_balance > 0 && <Button onClick={() => router.visit(route("admin.payments.create", invoice.id))}>Make a Payment</Button>}
            {invoice.status !== "paid" && invoice.invoice_type !== "contract_cancellation" && <Button icon={BiPencil} variant="outline" onClick={() => setEditOpen(true)}>Edit Invoice</Button>}
            <Button icon={BiPrinter} variant="outline" onClick={() => router.get(route('admin.invoices.invoice.print', id))}>Print Invoice</Button>
            <Button icon={BiPrinter} variant="outline" onClick={() => router.get(route('admin.invoices.statement.print', id))}>Print Statement</Button>
          </div>
        </div>

        {invoice.contract_id && <div className="rounded-lg border border-gray-200 p-5">
          <h3 className="mb-4 text-sm font-semibold text-gray-900">Contract Information</h3>
          <div className="grid gap-4 text-sm sm:grid-cols-3">
            <Detail label="Contract Number" value={`#${contract?.id ?? invoice.contract_id}`} />
            <Detail label="Contract Start Date" value={formatDate(contract?.start_date ?? invoice.contract_start_date)} />
            <Detail label="Contract End Date" value={formatDate(contract?.end_date ?? invoice.contract_end_date)} />
          </div>
          {invoice.invoice_type === "contract_cancellation" && <p className="mt-4 rounded-md bg-muted/40 px-3 py-2 text-sm">Cancellation fee: <strong>{formatCurrency(invoice.total_amount)} MMK</strong></p>}
        </div>}

        {/* INVOICE INFORMATION */}
        <section className="space-y-3">
          <div className="ps-2">
            <h2 className="text-lg font-semibold text-primary">Invoice Information</h2>
            <p className="text-sm text-muted-foreground">Detail information of your invoice.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-5 sm:grid-cols-2 lg:grid-cols-4">

            <div>
              <p className="text-xs text-gray-500">Invoice Number</p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                {invoice.invoice_number}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">School</p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                {invoice.school?.name ?? "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Issued Date</p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                {formatDate(invoice.issued_at)}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Due Date</p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                {formatDate(invoice.due_at)}
              </p>
            </div>

          </div>
        </section>

        <section className="space-y-3">
          <div className="ps-2">
            <h2 className="text-lg font-semibold text-primary">Summary & Statement</h2>
            <p className="text-sm text-muted-foreground">Invoice statement and outstanding balance information.</p>
          </div>

          <div className="grid gap-4 rounded-lg border border-gray-200 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <PaymentSummary label="Invoice Total" value={invoice.paymentSummary?.invoice_total ?? invoice.total_amount} />
            <PaymentSummary label="Total Paid" value={invoice.paymentSummary?.total_paid ?? 0} />
            <PaymentSummary label="Pending Payments" value={invoice.paymentSummary?.pending_payment_amount ?? 0} />
            <PaymentSummary label="Outstanding Balance" value={invoice.paymentSummary?.outstanding_balance ?? invoice.total_amount} />
          </div>
        </section>

        {/* SCHOOL INFORMATION */}
        <section className="space-y-3">
          <div className="ps-2">
            <h2 className="text-lg font-semibold text-primary">School Information</h2>
            <p className="text-sm text-muted-foreground">Related school basic information.</p>
          </div>

          <div className="rounded-lg border border-gray-200 p-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">School Name</span>
                <span className="font-medium text-gray-900">
                  {invoice.school?.name ?? "—"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Address</span>
                <span className="font-medium text-gray-900">
                  {invoice.school?.address ?? "—"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INVOICE ITEMS */}
        <section className="space-y-3">
          <div className="ps-2">
            <h2 className="text-lg font-semibold text-primary">Invoice Items Table</h2>
            <p className="text-sm text-muted-foreground">Detail information of invoice items.</p>
          </div>
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3 text-right">Unit Price</th>
                    <th className="px-5 py-3 text-right">Discount</th>
                    <th className="px-5 py-3 text-right">Amount</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {invoice.items?.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {item.description}
                      </td>
                      <td className="px-5 py-4 text-right text-gray-600">{formatCurrency(item.unit_price)}</td>
                      <td className="px-5 py-4 text-right text-red-600">{formatCurrency(item.discount_amount)}</td>
                      <td className="px-5 py-4 text-right font-medium text-gray-900">{formatCurrency(item.total_price ?? Number(item.quantity ?? 1) * Number(item.unit_price ?? 0) - Number(item.discount_amount ?? 0))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* TOTAL SUMMARY */}
        <div className="flex justify-end">
          <div className="w-full space-y-3 rounded-lg border border-gray-200 p-5 sm:w-80">

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(invoice.subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Discount</span>
              <span className="font-medium text-red-600">
                -{formatCurrency(invoice.discount_amount)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(invoice.tax_amount)}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between">
                <span className="text-sm font-semibold text-gray-900">
                  Grand Total
                </span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(invoice.total_amount)} MMK
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}

function PaymentSummary({ label, value }) {
  return <div><p className="text-xs text-gray-500">{label}</p><p className="mt-1 text-sm font-semibold text-gray-900">{formatCurrency(value)} MMK</p></div>;
}

function Detail({ label, value }) {
  return <div><p className="text-xs text-gray-500">{label}</p><p className="mt-1 font-semibold text-gray-900">{value || "—"}</p></div>;
}

View.layout = (page) => <AdminLayout>{page}</AdminLayout>;
