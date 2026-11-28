import { useEffect } from "react";
import PageHeader from "../../Components/App/PageHeader";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs()

  /**
   * Page Breadcrumb Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Plans", href: "/admin/plans" },
      { label: "Plan Detail" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader title="Plan Detail" description="See your plan detail here." />
    </>
  )
}