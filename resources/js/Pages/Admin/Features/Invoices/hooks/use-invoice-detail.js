import { useEffect, useState } from "react";
import { findInvoiceById } from "../api/invoice-api";
import { toast } from "react-toastify";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function useInvoiceDetail(id) {
  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchInvoice = async () => {
    setLoading(true)
    try {
      const data = await findInvoiceById(id)
      setInvoice(data)
    } catch (error) {
      console.error(
        "Error occured white fetching invoice.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch invoice."
      );
    } finally {
      setLoading(false)
    }
  }

  const handleEditInvoice = (id) => {
    router.get(route("admin.invoices.invoice.edit", id))
  }

  useEffect(() => {
    fetchInvoice();
  }, [id])

  return {
    invoice,
    loading,
    handleEditInvoice,
  }
}