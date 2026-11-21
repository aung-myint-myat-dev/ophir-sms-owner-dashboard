import { BiCreditCard, BiPlus, BiSearch } from "react-icons/bi";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import AdminLayout from "../../Layouts/AdminLayout";
import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import usePlanList from "./hooks/use-plan-list";
import PlanTable from "./Components/plan-table";
import Input from "../../Components/Ui/Input";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const {
    plans,
    loading,
    search,
    setSearch,
    handleDeletePlan,
  } = usePlanList()

  /**
   * Page Breadcrumbs Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Plans" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader
        title="Plans"
        description="View your plans list here."
        icon={BiCreditCard}
      />

      <div className="mt-6">
        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search module by name..." />
          </div>

          {/* Create form trigger */}
          <Button icon={BiPlus}>New Module</Button>
        </div>

        {/* DATA TABLE */}
        <PlanTable
          plans={plans}
          loading={loading}
          onDelete={handleDeletePlan}
        />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>