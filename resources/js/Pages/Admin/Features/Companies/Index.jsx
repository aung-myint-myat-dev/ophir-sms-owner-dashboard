import { BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import Input from "../../Components/Ui/Input";
import Button from "../../Components/Ui/Button";
import useCompanyList from "./hooks/use-company-list";
import CompanyTable from "./components/company-table";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    companies,
    search,
    loading,
    setSearch,
    handleViewCompany,
    handleAddPackages,
    handleDeleteCompany,
  } = useCompanyList()

  /**
   * Page breadcrumb setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Schools" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      {/* Page header */}
      <PageHeader title="Companies" description="View your companies list here." />

      {/* Page content */}
      <div className="mt-6">

        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search company by name..." />
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New School</Button>
        </div>

        {/* DATA TABLE */}
        <CompanyTable
          companies={companies}
          loading={loading}
          onView={handleViewCompany}
          onAddPackages={handleAddPackages}
          onDelete={handleDeleteCompany}
        />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>