import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { all, destroy } from "../api/api";
import { schoolName } from "../libs/utils";

export default function useList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredStatus, setFilteredStatus] = useState("all");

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
    refetch: fetchData,
    handleDelete,
  };
}