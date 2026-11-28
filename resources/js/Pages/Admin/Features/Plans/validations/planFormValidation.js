export function validatePlanForm(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Plan name is required."
  }

  return errors;
}