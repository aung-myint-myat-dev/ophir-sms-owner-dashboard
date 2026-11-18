import { BiCreditCard, BiPlus } from "react-icons/bi";
import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import { plans } from "../../Database/plans";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/Columns";
import Create from "./Create";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import Edit from "./Edit";
import { useEffect, useMemo, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selecredPlanId, setSelectedPlanId] = useState(null)
  const deleteConfirmation = useDeleteConfirmation();

  const selectedPlan = useMemo(() => {
    return plans.find((plan) => plan.id === selecredPlanId) ?? null
  }, [selecredPlanId])

  const handleDelete = (id) => {
    deleteConfirmation.requestConfirmation();
    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedPlanId(id);
  }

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
      <PageHeader title="Plans" description="View your plans list here." icon={BiCreditCard} />
      <div className="mt-6">
        <DataTable
          columns={columns}
          data={plans}
          searchKey="name"
          filterPlaeholder="Filter by name..."
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        >
          <Create />
        </DataTable>
      </div>

      <Edit
        open={!!selectedPlan}
        plan={selectedPlan}
        onClose={() => setSelectedPlanId(null)}
        onUpdate={console.log('hello')}
      />
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>