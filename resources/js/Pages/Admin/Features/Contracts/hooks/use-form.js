import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { show, store, update } from "../api/api";
import {
  CONTRACT_FORM_NUMERIC_FIELDS,
  EMPTY_CONTRACT_FORM,
  EMPTY_CONTRACT_FORM_ERROR,
} from "../libs/constants";
import { validateForm } from "../libs/validation";

const isEditMode = (id) => id !== undefined && id !== null;

const formatFormData = (data) => ({
  ...Object.fromEntries(
    Object.keys(EMPTY_CONTRACT_FORM).map((key) => [key, data[key] ?? ""])
  ),
  terms_and_conditions: (data.terms_and_conditions ?? []).map((group) => ({
    ...group,
    items: (group.items ?? []).map((item) => ({ ...item })),
  })),
});

const formatSubmitData = (form) =>
  Object.fromEntries(
    Object.entries(form).map(([key, value]) => [
      key,
      CONTRACT_FORM_NUMERIC_FIELDS.includes(key) ? Number(value) : value,
    ])
  );

export default function useForm(id) {
  const isEdit = isEditMode(id);

  const [form, setForm] = useState(EMPTY_CONTRACT_FORM);
  const [errors, setErrors] = useState(EMPTY_CONTRACT_FORM_ERROR);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;

    let active = true;

    const fetchContract = async () => {
      setLoading(true);

      try {
        const data = await show(id);

        if (!active) return;

        if (!data) {
          toast.error("Contract not found.");
          return;
        }

        setForm(formatFormData(data));
      } catch (error) {
        if (!active) return;

        console.error(error);
        toast.error("Failed to fetch contract.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchContract();

    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const handleSubmit = async (onSuccess) => {
    const nextErrors = validateForm(form);

    setErrors({
      ...EMPTY_CONTRACT_FORM_ERROR,
      ...nextErrors,
    });

    if (Object.keys(nextErrors).length > 0) {
      return false;
    }

    setLoading(true);

    try {
      const data = formatSubmitData(form);

      let savedContract;
      if (isEdit) {
        savedContract = await update(id, data);
      } else {
        savedContract = await store(data);
      }

      toast.success(
        `Contract ${isEdit ? "updated" : "created"} successfully.`
      );

      if (onSuccess) {
        await onSuccess();
      }

      return savedContract;
    } catch (error) {
      console.error(error);

      toast.error(
        `Failed to ${isEdit ? "update" : "create"} contract.`
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    setForm,
    errors,
    setErrors,
    loading,
    handleSubmit,
  };
}
