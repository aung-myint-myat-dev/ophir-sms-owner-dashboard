import { BiBox } from "react-icons/bi";
import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import { modules } from "../../Database/modules";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/Columns";
import Create from "./Create";
import Edit from "./Edit";
import { useEffect, useMemo, useState } from "react";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selectedModuleId, setSelectedModuleId] = useState(null)
  const deleteConfirmation = useDeleteConfirmation();

  const selectedModule = useMemo(() => {
    return modules.find((module) => module.id === selectedModuleId) ?? null
  }, [selectedModuleId])

  const handleDelete = async (id) => {
    deleteConfirmation.requestConfirmation();
    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedModuleId(id);
  }

  /**
   * PAGE BREADCRUMBS SETUP
   */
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