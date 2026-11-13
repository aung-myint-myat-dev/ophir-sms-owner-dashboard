import { useMemo } from "react";
import { companies } from "../../Database/companies";
import AdminLayout from "../../Layouts/AdminLayout";
import PageHeader from "../../Components/App/PageHeader";

export default function View({ id }) {
  const company = useMemo(() => {
    return companies.find((company) => company.id === Number(id)) ?? null
  }, [id])

  if (!company) return <div>No Company Found!.</div>

  return (
    <AdminLayout>
      <PageHeader title={company.name} description={`Detail informations of ${company.name}`} />
    </AdminLayout>
  )
}