import { BiCreditCard, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import Input from "../../Components/Ui/Input";
import InvoiceTable from "./components/invoice-table";
import useInvoiceList from "./hooks/use-invoice-list";
import View from "./View";
import Select, { SelectOption } from "../../Components/Ui/Select";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    invoices,
    selectedInvoiceId,
    loading,
    filteredStatus,
    search,
    setSearch,
    setFilteredStatus,
    handleViewInvoice,
    handleDeleteInvoice,
    handlePrintInvoice,
  } = useInvoiceList()

  /**
   * Page Breadcrumbs Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Invoices" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader
        title="Invoices"
        description="View your invoices list here."
        icon={BiCreditCard}
      />

      <div className="mt-6">
        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="flex items-center gap-3 w-full max-w-md">
            <div className="w-full max-w-sm">
              <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search invoice by company name..." />
            </div>

            <div>
              <Select onChange={(e) => {
                setFilteredStatus(e.target.value)
              }} value={filteredStatus}>
                <SelectOption value="all">All</SelectOption>
                <SelectOption value="pending">Pending</SelectOption>
                <SelectOption value="paid">Paid</SelectOption>
                <SelectOption value="unpaid">Unpaid</SelectOption>
              </Select>
            </div>
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New Invoice</Button>
        </div>

        {/* DATA TABLE */}
        <InvoiceTable
          invoices={invoices}
          loading={loading}
          onView={handleViewInvoice}
          onPrint={handlePrintInvoice}
          onDelete={handleDeleteInvoice}
        />
      </div>

    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>