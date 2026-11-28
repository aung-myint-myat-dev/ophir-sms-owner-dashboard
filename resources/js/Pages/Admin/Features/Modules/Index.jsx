import { BiBox, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import useModuleList from "./hooks/use-module-list";
import ModuleTable from "./components/module-table";
import Input from "../../Components/Ui/Input";
import Button from "../../Components/Ui/Button";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import Create from "./Create";
import Edit from "./Edit";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [editingModuleId, setEditingModuleId] = useState(null)

  const {
    modules,
    search,
    loading,
    refetch,
    setSearch,
    handleDeleteModule,
    handleAddPackage,
  } = useModuleList()

  const handleViewDetail = (id) => {
    router.get(route("admin.modules.view", id))
  }

  const handleEditModule = (id) => {
    setShowEditForm(true)
    setEditingModuleId(id)
  }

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
          <Button icon={BiPlus} onClick={() => setShowCreateForm(true)}>New Module</Button>
        </div>

        {/* DATA TABLE */}
        <ModuleTable
          modules={modules}
          loading={loading}
          onAddPackage={handleAddPackage}
          onView={handleViewDetail}
          onEdit={handleEditModule}
          onDelete={handleDeleteModule}
        />
      </div>

      <Create
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onSuccess={refetch}
      />

      <Edit
        id={editingModuleId}
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        onSuccess={refetch}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>