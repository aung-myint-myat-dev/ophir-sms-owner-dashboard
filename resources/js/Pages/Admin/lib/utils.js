export function handleChange(event, setForm) {
  const { name, value } = event.target;
  setForm((prev) => ({
    ...prev,
    [name]: value,
  }))
}

export const formatCurrency = (amount) => `${amount.toLocaleString("en-US")} MMK`;