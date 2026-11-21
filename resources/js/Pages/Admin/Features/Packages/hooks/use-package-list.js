import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { deletePackage, getPackages } from "../api/package-api";

export default function usePackageList() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchPackages = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getPackages(searchKeyword);
      setPackages(data)
    } catch (error) {
      console.error(
        "Error occured white fetching packages.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch packages."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeletePackage = (pkg) => {
    if (!pkg) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${pkg.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        await deletePackage(pkg.id);
        toast.success("Package deleted successfully.");
        await fetchPackages(search);
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPackages(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    packages,
    loading,
    search,
    setSearch,
    handleDeletePackage,
  }
}