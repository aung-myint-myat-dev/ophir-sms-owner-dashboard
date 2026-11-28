import { useEffect, useState } from "react";
import { deleteModule, getModules } from "../api/module-api";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function useModuleList() {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchModules = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getModules(searchKeyword);
      setModules(data)
    } catch (error) {
      console.error(
        "Error occured white fetching modules.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch modules."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteModule = (module) => {
    if (!module) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${module.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        await deleteModule(module.id);
        toast.success("Module deleted successfully.");
        await fetchModules(search);
      },
    });
  };

  const handleAddPackage = (id) => {
    router.get(route("admin.modules.module.addPackage", id))
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchModules(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    modules,
    loading,
    search,

    refetch: fetchModules,
    setSearch,
    handleAddPackage,
    handleDeleteModule,
  }
}