import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs();

  /**
   * Page Breadcrumb Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Modules", href: "/admin/modules" },
      { label: "Detail" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader title="Module Detail" description="View your modules's packages and plan here." />
    </>
  )
}

View.layout = (page) => <AdminLayout>{page}</AdminLayout>