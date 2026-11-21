import { BiBox, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import Input from "../../Components/Ui/Input";
import Button from "../../Components/Ui/Button";
import useUserList from "./hooks/use-user-list";
import UserTable from "./components/user-table";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    users,
    search,
    loading,
    setSearch,
    handleDeleteUser,
  } = useUserList()

  /**
   * Page breadcrumb setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Users" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      {/* Page header */}
      <PageHeader title="Users" description="View your users list here." />

      {/* Page content */}
      <div className="mt-6">

        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search user by name..." />
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New User</Button>
        </div>

        {/* DATA TABLE */}
        <UserTable
          users={users}
          loading={loading}
          onDelete={handleDeleteUser}
        />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>