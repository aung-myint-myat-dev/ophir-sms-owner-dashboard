import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import { packages } from "../../Database/packages";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/Columns";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import { useEffect, useMemo, useState } from "react";
import Create from "./Create";
import Edit from "./Edit";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selectedPkgId, setSelectedPkgId] = useState(null)
  const deleteConfirmation = useDeleteConfirmation();

  const selectedPkg = useMemo(() => {
    return packages.find((pkg) => pkg.id === selectedPkgId) ?? null
  }, [selectedPkgId])

  const handleDelete = async (id) => {
    deleteConfirmation.requestConfirmation();
    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedPkgId(id);
  }

  /**
   * PAGE BREADCRUMBS SETUP
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Packages" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader title="Packages" description="View your packages list here." />
      <div className="mt-6">
        <DataTable
          columns={columns}
          data={packages}
          searchKey="name"
          filterPlaeholder="Filter by name..."
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        >
          <Create />
        </DataTable>
      </div>

      <Edit
        open={!!selectedPkg}
        pkg={selectedPkg}
        onClose={() => setSelectedPkgId(null)}
        onUpdate={console.log('hello')}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>