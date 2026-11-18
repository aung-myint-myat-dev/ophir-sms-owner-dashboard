import { BiUser } from "react-icons/bi";
import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import { users } from "../../Database/users";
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
  const [selectedUserId, setSelectedUserId] = useState(null)
  const deleteConfirmation = useDeleteConfirmation();

  const selectedUser = useMemo(() => {
    return users.find((user) => user.id === selectedUserId) ?? null
  }, [selectedUserId])

  const handleDelete = async (id) => {
    deleteConfirmation.requestConfirmation();

    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedUserId(id);
  }

  useEffect(() => {
    setBreadcrumbs([
      { label: "Users" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])
  return (
    <>
      <PageHeader title="Users" description="View your users list here." icon={BiUser} />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={users}
          searchKey="name"
          filterPlaeholder="Filter by name..."
          handleDelete={handleDelete}
          handleEdit={handleEdit}>
          <Create />
        </DataTable>
      </div>

      <Edit
        open={!!selectedUser}
        user={selectedUser}
        onClose={() => setSelectedUserId(null)}
        onUpdate={console.log('hello')}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>