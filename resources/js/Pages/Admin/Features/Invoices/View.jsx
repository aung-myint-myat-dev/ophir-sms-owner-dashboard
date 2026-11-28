import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import AdminLayout from "../../Layouts/AdminLayout";
import useInvoiceDetail from "./hooks/use-invoice-detail";
import { formatCurrency, formatDate } from "../../lib/utils";
import Badge from "../../Components/Ui/Badge";
import Button from "../../Components/Ui/Button";
import { BiPen, BiPencil } from "react-icons/bi";
import { getModulePackagePlanNames } from "../../Database/subscriptions";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs()
  const {
    invoice,
    loading,
    handleEditInvoice,
  } = useInvoiceDetail(id);

  console.log(invoice)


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
      <div className="space-y-6">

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

          {invoice.status === "pending" && (
            <Button icon={BiPencil} onClick={() => handleEditInvoice(invoice.id)}>Edit</Button>
          )}
        </div>

        {/* INVOICE INFORMATION */}
        <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-5 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <p className="text-xs text-gray-500">Invoice Number</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {invoice.invoice_number}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Company</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              {invoice.companyName}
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

        {/* COMPANY INFORMATION */}
        <div className="rounded-lg border border-gray-200 p-5">
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Billed To
          </h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Company Name</span>
              <span className="font-medium text-gray-900">
                {invoice.companyName}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Company ID</span>
              <span className="font-medium text-gray-900">
                #{invoice.company_id}
              </span>
            </div>
          </div>
        </div>

        {/* INVOICE ITEMS */}
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <div className="border-b border-gray-200 px-5 py-4">
            <h3 className="text-sm font-semibold text-gray-900">
              Invoice Items
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-3">Item</th>
                  <th className="px-5 py-3 text-right">Price</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {invoice.items?.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4 font-medium text-gray-900">
                      {getModulePackagePlanNames(item.module_package_plan_id)}
                    </td>
                    <td className="px-5 py-4 text-right text-gray-600">
                      {formatCurrency(item.unit_price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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

View.layout = (page) => <AdminLayout>{page}</AdminLayout>;
