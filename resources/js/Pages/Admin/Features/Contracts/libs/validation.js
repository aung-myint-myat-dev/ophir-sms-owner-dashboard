import { validateNonNegative, validateRequired } from "../../../lib/validationRules";

const validateDateRange = (form, errors, { previousContract = null, isRenewal = false } = {}) => {
  if (form.start_date && form.end_date) {
    if (isRenewal ? form.end_date <= form.start_date : form.end_date < form.start_date) {
      errors.end_date = isRenewal
        ? "End date must be later than the start date."
        : "End date must be after the start date.";
    }
  }

  if (isRenewal && form.start_date && previousContract && form.start_date <= previousContract.end_date) {
    errors.start_date = "The new term cannot overlap the previous contract period.";
  }
};

export function validateForm(form) {
  const errors = {};

  validateRequired(form, [
    ["package_id", "Package is required."],
    ["school_id", "School is required."],
    ["start_date", "Start date is required."],
    ["end_date", "End date is required."],
    ["status", "Status is required."],
  ], errors);

  validateNonNegative(form, [
    "number_of_student",
    "price_per_student",
    "installation_and_trainning_fee",
    "cancellation_fee",
  ], errors);

  validateDateRange(form, errors);

  return errors;
}

export function validateRenewalForm(form, previousContract) {
  const errors = {};

  validateRequired(form, [
    ["start_date", "New start date is required."],
    ["end_date", "New end date is required."],
  ], errors);

  validateNonNegative(form, [
    "price_per_student",
    "installation_and_trainning_fee",
    "cancellation_fee",
  ], errors);

  if (!isEmpty(form.number_of_student) &&
    (!Number.isInteger(Number(form.number_of_student)) || Number(form.number_of_student) < 1)) {
    errors.number_of_student = "Enter at least one student.";
  } else if (isEmpty(form.number_of_student)) {
    errors.number_of_student = "Enter at least one student.";
  }

  validateDateRange(form, errors, { previousContract, isRenewal: true });

  return errors;
}