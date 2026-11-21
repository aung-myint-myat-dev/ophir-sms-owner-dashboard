import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { getSubscriptions } from "../api/subscription-api";

export default function useSubscriptionList() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchSubscriptions = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getSubscriptions(searchKeyword);
      setSubscriptions(data)
    } catch (error) {
      console.error(
        "Error occured white fetching subscriptions.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch subscriptions."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteModule = (subscription) => {
    if (!subscription) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${subscription.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        // await deleteModule(subscription.id);
        toast.success("Subscription deleted successfully.");
        await fetchSubscriptions(search);
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSubscriptions(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    subscriptions,
    loading,
    search,

    setSearch,
    handleDeleteModule,
  }
}