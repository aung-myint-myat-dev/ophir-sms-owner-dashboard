
import { useEffect, useState } from "react";
import { EMPTY_MODULE_FORM, EMPTY_MODULE_FORM_ERRORS } from "../constants";
import { getModule, storeModule, updateModule } from "../api/module-api";
import { validateModuleForm } from "../validations/module-form-validation";
import { toast } from "react-toastify";

export default function useModuleForm(id) {
  const isEdit = !!id;
  const [form, setForm] = useState(EMPTY_MODULE_FORM);
  const [errors, setErrors] = useState(EMPTY_MODULE_FORM_ERRORS);
  const [loading, setLoading] = useState(false);

  const fetchModule = async () => {
    setLoading(true)
    try {
      const data = await getModule(id)
      setForm(data)
    } catch (error) {
      console.error(
        "Error occured while fetching module.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch module."
      );
    } finally {
      setLoading(false)
    }
  }

  const validate = () => {
    const valadationErrors = validateModuleForm(form)
    setErrors(valadationErrors)
    return Object.keys(valadationErrors).length === 0;
  }

  const handleSubmit = async (onSuccess) => {
    if (!validate()) return;
    setLoading(true)
    try {
      isEdit ? await updateModule(id, form) : storeModule(form);
      if (onSuccess) await onSuccess();
      toast.success("Module created successfully.")
      return true;
    } catch (error) {
      console.error(
        "Error occured while storing module.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to store module."
      );
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isEdit) {
      fetchModule();
    }
  }, [id])

  return {
    form,
    errors,
    loading,
    setForm,
    setErrors,
    handleSubmit,
  };
}
