import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { deleteCompany, getCompanies } from "../api/company-api";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function useCompanyList() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchCompanies = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getCompanies(searchKeyword);
      setCompanies(data)
    } catch (error) {
      console.error(
        "Error occured white fetching companies.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch companies."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteCompany = (company) => {
    if (!company) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${company.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        await deleteCompany(company.id);
        toast.success("Company deleted successfully.");
        await fetchCompanies(search);
      },
    });
  };

  const handleViewCompany = (id) => {
    router.get(route("admin.companies.view", id))
  }

  const handleAddPackages = (id) => {
    router.get(route("admin.companies.addPackages", id))
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCompanies(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    companies,
    loading,
    search,
    setSearch,
    handleViewCompany,
    handleAddPackages,
    handleDeleteCompany,
  }
}