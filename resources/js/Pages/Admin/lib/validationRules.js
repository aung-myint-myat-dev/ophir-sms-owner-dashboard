const isEmpty = (value) => value === "" || value === null || value === undefined;

export const validateRequired = (form, fields, errors) => {
  fields.forEach(([key, message]) => {
    if (isEmpty(form[key])) errors[key] = message;
  });
};

export const validateNonNegative = (form, fields, errors) => {
  fields.forEach((key) => {
    if (isEmpty(form[key]) || !Number.isFinite(Number(form[key])) || Number(form[key]) < 0) {
      errors[key] = "Enter a valid non-negative amount.";
    }
  });
};