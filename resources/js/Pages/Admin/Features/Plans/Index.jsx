import { BiCreditCard, BiPlus } from "react-icons/bi";
import DataTable from "../../Components/App/DataTable/DataTable";
import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import { plans } from "../../Database/plans";
import AdminLayout from "../../Layouts/AdminLayout";
import { columns } from "./Components/Columns";
import Create from "./Create";
import useDeleteConfirmation from "../../Hooks/use-delete-confirmation";
import DeleteConfirmationModal from "../../Components/DeleteConfirmationModal";
import Edit from "./Edit";
import { useEffect, useMemo, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const [selecredPlanId, setSelectedPlanId] = useState(null)
  const { confirm, options, handleClose, isOpen } = useDeleteConfirmation();

  const selectedPlan = useMemo(() => {
    return plans.find((plan) => plan.id === selecredPlanId) ?? null
  }, [selecredPlanId])

  const handleDelete = async (id) => {
    console.log("deleting", id);
    const result = await confirm({
      title: "Delete Plan!",
      description: "Are you sure want to delete this plan?.",
    })

    if (!result) return;

    // API Call here.
  }

  const handleEdit = async (id) => {
    setSelectedPlanId(id);
  }

  useEffect(() => {
    setBreadcrumbs([
      { label: "Plans" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])
  return (
    <>
      <PageHeader title="Plans" description="View your plans list here." icon={BiCreditCard}>
        <Button>New Plans</Button>
      </PageHeader>

      <div className="mt-6">
        <DataTable handleDelete={handleDelete} handleEdit={handleEdit} columns={columns} data={plans} searchKey="name" filterPlaeholder="Filter by name...">
          <Create />
        </DataTable>
      </div>

      <DeleteConfirmationModal open={isOpen} {...options} onConfirm={() => handleClose(true)} onCancel={() => handleClose(false)} />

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