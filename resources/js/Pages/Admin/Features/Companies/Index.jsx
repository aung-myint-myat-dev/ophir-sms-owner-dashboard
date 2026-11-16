import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/DataTable/Columns";
import DataTable from "../../Components/App/DataTable/DataTable";
import { companies } from "../../Database/companies";
import Create from "./Create";
import DeleteConfirmationModal from "../../Components/DeleteConfirmationModal";
import Edit from "./Edit";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import { useEffect, useMemo, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selectedCompanyId, setSelectedCompanyId] = useState(null)
  const { confirm, options, handleClose, isOpen } = useDeleteConfirmation();

  const selectedCompany = useMemo(() => {
    return companies.find((company) => company.id === selectedCompanyId) ?? null
  }, [selectedCompanyId])

  const handleDelete = async (id) => {
    console.log("deleting", id);
    const result = await confirm({
      title: "Delete Company!",
      description: "Are you sure want to delete this company?.",
    })

    if (!result) return;

    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedCompanyId(id);
  }

  // Breadcrumb Setup
  useEffect(() => {
    setBreadcrumbs([
      { label: "Companies" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])
  return (
    <>
      <PageHeader title="Companies" description="Views your companies here.">
      </PageHeader>
      <div className="mt-6">
        <DataTable
          columns={columns}
          data={companies}
          searchKey="name"
          filterPlaeholder="Filter by name..."
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        >
          <Create />
        </DataTable>
      </div>

      <DeleteConfirmationModal
        open={isOpen} {...options}
        onConfirm={() => handleClose(true)}
        onCancel={() => handleClose(false)}
      />

      <Edit
        open={!!selectedCompany}
        company={selectedCompany}
        onClose={() => setSelectedCompanyId(null)}
        onUpdate={console.log('hello')}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>