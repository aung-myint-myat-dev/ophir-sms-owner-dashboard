import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs"
import AdminLayout from "../../Layouts/AdminLayout";
import PageHeader from "../../Components/App/PageHeader";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs();

  /**
   * PAGE BREADCRUMBS SETUP
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Invoices" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])
  return (
    <>
      <PageHeader
        title="Invoices"
        description="View your invoice lists here."
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>