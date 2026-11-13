import { useEffect, useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";
import Select, { SelectOption } from "../../Components/Ui/Select";

export default function Edit({
  open,
  user,
  onClose,
  onUpdate,
}) {

  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
  })

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name,
        email: user.email,
        username: user.username,
      }))
    }
  }, [user])

  if (!user) {
    return null;
  }

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title="Edit User"
        description="Edit your user here."
        size="md"
        footer={
          <>
            <Button
              onClick={onClose}
              variant="secondary"
            >
              Cancel
            </Button>

            <Button
              onClick={onUpdate}
            >
              Update
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field
            label="Company"
            htmlFor="company"
            required
          >
            <Select
              // onChange={(e) => setRole(e.target.value)}
              placeholder="Select company"
            >
              <SelectOption value="admin">
                Admin
              </SelectOption>

              <SelectOption value="customer">
                Customer
              </SelectOption>

              <SelectOption value="employee">
                Employee
              </SelectOption>
            </Select>
          </Field>

          <Field
            label="Name"
            htmlFor="name"
            required
          >
            <Input
              id="name"
              name="name"
              placeholder="Enter user name"
              value={form.name ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>

          <Field
            label="Username"
            htmlFor="username"
            required
          >
            <Input
              id="username"
              name="username"
              placeholder="Enter user username"
              value={form.username ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>

          <Field
            label="Email"
            htmlFor="email"
            required
          >
            <Input
              id="email"
              name="email"
              placeholder="Enter user email"
              value={form.email ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>
        </div>
      </Modal>
    </>
  )
}