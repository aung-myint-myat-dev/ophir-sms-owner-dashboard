
import { useEffect, useState } from "react";
import {
  EMPTY_PLAN_FORM,
  EMPTY_PLAN_FORM_ERRORS,
} from "../constants";
import { validatePlanForm } from "../validations/planFormValidation";
import { getPlan, storePlan, updatePlan } from "../api/plan-api";
import { toast } from "react-toastify";

export default function usePlanForm(id) {
  const isEdit = !!id;
  const [form, setForm] = useState(EMPTY_PLAN_FORM);
  const [errors, setErrors] = useState(EMPTY_PLAN_FORM_ERRORS);
  const [loading, setLoading] = useState(false);
  
  const fetchPlan = async () => {
    setLoading(true)
    try {
      const plan = await getPlan(id)

      setForm({
        id: plan.id ?? "",
        name: plan.name ?? "",
      })
    } catch (error) {
      console.error(
        "Error occured while fetching plan.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch plan."
      );
    } finally {
      setLoading(false)
    }
  }
  
  const validate = () => {
    const valadationErrors = validatePlanForm(form)
    setErrors(valadationErrors)
    return Object.keys(valadationErrors).length === 0;
  }

  const handleSubmit = async (onSuccess) => {
    if (!validate()) return;
    setLoading(true)
    try {
      isEdit ? await updatePlan(id, form) : await storePlan(form)
      if (onSuccess) await onSuccess();
      toast.success("Plan created successfully.")
      return true;
    } catch (error) {
      console.error(
        "Error occured while storing plans.",
        error.response?.data || error
      );
      toast.error(
        error.response?.data?.message ||
        "Failed to store plans."
      );
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isEdit) {
      fetchPlan();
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
