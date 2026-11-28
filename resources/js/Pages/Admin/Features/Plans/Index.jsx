
import { BiCreditCard, BiPlus, BiSearch } from "react-icons/bi";
import { useEffect, useState } from "react";

import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import Input from "../../Components/Ui/Input";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import usePlanList from "./hooks/use-plan-list";
import PlanTable from "./Components/plan-table";
import Create from "./Create";
import Edit from "./Edit";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs();

  const {
    plans,
    loading,
    search,
    setSearch,
    refetch,
    handleDeletePlan,
  } = usePlanList();

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [editingPlanId, setEditingPlanId] = useState(null)

  const handleEditPlan = (id) => {
    setShowEditForm(true)
    setEditingPlanId(id)
  }

  useEffect(() => {
    setBreadcrumbs([{ label: "Plans" }]);

    return () => setBreadcrumbs([]);
  }, [setBreadcrumbs]);

  return (
    <>
      <PageHeader
        title="Plans"
        description="View your plans list here."
        icon={BiCreditCard}
      />

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="w-full max-w-sm">
            <Input
              leftIcon={BiSearch}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plan by name..."
            />
          </div>

          <Button onClick={() => setShowCreateForm(true)} icon={BiPlus}>
            New Plan
          </Button>
        </div>

        <PlanTable
          plans={plans}
          loading={loading}
          onDelete={handleDeletePlan}
          onEdit={handleEditPlan}
        />
      </div>

      <Create
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onSuccess={refetch}
      />

      <Edit
        id={editingPlanId}
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        onSuccess={refetch}
      />
    </>
  );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;
