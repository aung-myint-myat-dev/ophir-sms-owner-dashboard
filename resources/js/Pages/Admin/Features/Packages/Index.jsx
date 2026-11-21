import { BiPackage, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import Input from "../../Components/Ui/Input";
import usePackageList from "./hooks/use-package-list";
import PackageTable from "./Components/package-table";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    packages,
    loading,
    search,
    setSearch,
    handleDeletePackage,
  } = usePackageList()

  /**
   * Page Breadcrumbs Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Packages" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader
        title="Packages"
        description="View your packages list here."
        icon={BiPackage}
      />

      <div className="mt-6">
        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search package by name..." />
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New Packagee</Button>
        </div>

        {/* DATA TABLE */}
        <PackageTable
          packages={packages}
          loading={loading}
          onDelete={handleDeletePackage}
        />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>