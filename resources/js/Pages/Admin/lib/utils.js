export function handleChange(event, setForm) {
  const { name, value } = event.target;
  setForm((prev) => ({
    ...prev,
    [name]: value,
  }))
} 