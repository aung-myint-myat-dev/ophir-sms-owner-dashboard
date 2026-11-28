export function validateModuleForm(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Module name is required."
  }

  return errors;
}