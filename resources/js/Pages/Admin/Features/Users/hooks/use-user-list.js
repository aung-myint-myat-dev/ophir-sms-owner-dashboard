import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useDeleteConfirmation from "../../../Hooks/use-delete-confirmation";
import { deleteUser, getUsers } from "../api/user-api";

export default function useUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const deleteConfirmation = useDeleteConfirmation();

  const fetchUsers = async (searchKeyword = "") => {
    setLoading(true);
    try {
      const data = await getUsers(searchKeyword);
      setUsers(data)
    } catch (error) {
      console.error(
        "Error occured white fetching users.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch users."
      );
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteUser = (user) => {
    if (!user) return;

    deleteConfirmation.requestConfirmation({
      title: `Are you sure you want to delete ${user.name}?`,
      description: "This action cannot be undone.",
      onConfirm: async () => {
        await deleteUser(user.id);
        toast.success("User deleted successfully.");
        await fetchUsers(search);
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search])

  return {
    users,
    loading,
    search,
    setSearch,
    handleDeleteUser,
  }
}