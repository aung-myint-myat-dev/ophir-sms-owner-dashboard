import { useMemo } from "react";
import { companies } from "../../Database/companies";
import AdminLayout from "../../Layouts/AdminLayout";
import PageHeader from "../../Components/App/PageHeader";

export default function AddPackages({ id }) {
  const company = useMemo(() => {
    return companies.find((company) => company.id === Number(id)) ?? null
  }, [id])

  return (
    <AdminLayout>
      <PageHeader title={`Add Packages`} description={`Packages for "${company.name}".`} />
    </AdminLayout>
  )
}