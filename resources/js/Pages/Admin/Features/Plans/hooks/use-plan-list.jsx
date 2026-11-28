import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { deletePlan, getPlans } from "../api/plan-api";

export default function usePlanList() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchPlans = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getPlans(searchKeyword);
      setPlans(data)
    } catch (error) {
      console.error(
        "Error occured white fetching plans.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch plans."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeletePlan = (plan) => {
    if (!plan) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${plan.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        await deletePlan(plan.id);
        toast.success("Plan deleted successfully.");
        await fetchPlans(search);
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPlans(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    plans,
    loading,
    search,
    setSearch,
    refetch: fetchPlans,
    handleDeletePlan,
  }
}