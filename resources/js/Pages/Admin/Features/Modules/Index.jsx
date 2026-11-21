import { BiBox, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import useModuleList from "./hooks/use-module-list";
import ModuleTable from "./components/module-table";
import Input from "../../Components/Ui/Input";
import Button from "../../Components/Ui/Button";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    modules,
    search,
    loading,
    setSearch,
    handleDeleteModule,
  } = useModuleList()

  /**
   * Page breadcrumb setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Modules" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      {/* Page header */}
      <PageHeader title="Modules" description="View your modules list here." icon={BiBox} />

      {/* Page content */}
      <div className="mt-6">

        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search module by name..." />
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New Module</Button>
        </div>

        {/* DATA TABLE */}
        <ModuleTable
          modules={modules}
          loading={loading}
          onDelete={handleDeleteModule}
        />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>