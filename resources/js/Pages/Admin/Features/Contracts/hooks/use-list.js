import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { all, destroy } from "../api/api";
import { schoolName } from "../libs/utils";
import { cancelContractAndCreateInvoice } from "../../Invoices/api/invoice-api";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function useList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredStatus, setFilteredStatus] = useState("all");
  const [cancelContract, setCancelContract] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const deleteConfirmation = useDeleteConfirmation();

  const fetchData = useCallback(async (keyword = search, status = filteredStatus) => {
    setLoading(true);
    try {
      const response = await all(keyword, status);
      setData(response);
    } catch (error) {
      console.error("Error occurred while fetching contracts.", error);
      toast.error("Failed to fetch contracts.");
    } finally {
      setLoading(false);
    }
  }, [search, filteredStatus]);

  const handleDelete = (contract) => {
    if (!contract) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete the contract for ${schoolName(contract.school_id)}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        try {
          await destroy(contract.id);
          toast.success("Contract deleted successfully.");
          await fetchData();
        } catch (error) {
          console.error("Error occurred while deleting contract.", error);
          toast.error("Failed to delete contract.");
        }
      },
    });
  };

  const confirmCancellation = async () => {
    if (!cancelContract || cancelling) return;
    setCancelling(true);
    try {
      const invoiceId = await cancelContractAndCreateInvoice(cancelContract.id);
      toast.success("Contract cancelled and invoice generated.");
      setContractToCancel(null);
      router.visit(route("admin.invoices.view", invoiceId));
    } catch (error) {
      toast.error(error.message ?? "Failed to cancel contract.");
    } finally {
      setCancelling(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(timer);
  }, [fetchData]);

  return {
    data,
    loading,
    search,
    setSearch,
    filteredStatus,
    setFilteredStatus,
    cancelContract,
    setCancelContract,
    cancelling,
    confirmCancellation,
    refetch: fetchData,
    handleDelete,
  };
}