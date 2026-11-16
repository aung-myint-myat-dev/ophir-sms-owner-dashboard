import { BiBox, BiPlus } from "react-icons/bi";
import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import { modules } from "../../Database/modules";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/Columns";
import Create from "./Create";
import DeleteConfirmationModal from "../../Components/DeleteConfirmationModal";
import Edit from "./Edit";
import { useEffect, useMemo, useState } from "react";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selectedModuleId, setSelectedModuleId] = useState(null)
  const { confirm, options, handleClose, isOpen } = useDeleteConfirmation();

  const selectedModule = useMemo(() => {
    return modules.find((module) => module.id === selectedModuleId) ?? null
  }, [selectedModuleId])

  const handleDelete = async (id) => {
    console.log("deleting", id);
    const result = await confirm({
      title: "Delete Module!",
      description: "Are you sure want to delete this module?.",
    })

    if (!result) return;

    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedModuleId(id);
  }

  useEffect(() => {
    setBreadcrumbs([
      { label: "Modules" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])
  
  return (
    <>
      <PageHeader title="Modules" description="View your modules list here." icon={BiBox} />
      <div className="mt-6">
        <DataTable
          columns={columns}
          data={modules}
          searchKey="name"
          filterPlaeholder="Filter by name..."
          handleDelete={handleDelete}
          handleEdit={handleEdit}>
          <Create />
        </DataTable>
      </div>

      <DeleteConfirmationModal open={isOpen} {...options} onConfirm={() => handleClose(true)} onCancel={() => handleClose(false)} />

      <Edit
        open={!!selectedModule}
        module={selectedModule}
        onClose={() => setSelectedModuleId(null)}
        onUpdate={console.log('hello')}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>