import { useEffect } from "react";
import PageHeader from "../../Components/App/PageHeader";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import AdminLayout from "../../Layouts/AdminLayout";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  /**
   * PAGE BREADCRUMB SETUP
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Payments" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader
        title="Payments"
        description="View your payments list here." />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>