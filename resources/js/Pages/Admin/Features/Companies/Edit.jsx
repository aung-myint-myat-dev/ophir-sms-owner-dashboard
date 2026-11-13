import { useEffect, useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";
import Textarea from "../../Components/Ui/Textarea";

export default function Edit({
  open,
  company,
  onClose,
  onUpdate,
}) {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone_number: '',
    address: '',
  })

  useEffect(() => {
    if (company) {
      setForm((prev) => ({
        ...prev,
        name: company.name,
        email: company.name,
        phone_number: company.phone_number,
        address: company.address,
      }))
    }
  }, [company])

  if (!company) {
    return null;
  }

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title="Edit Company"
        description="Edit your company here."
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
            label="Company Name"
            htmlFor="name"
            required
          >
            <Input
              id="name"
              name="name"
              placeholder="Enter company name"
              value={form.name ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>

          <Field
            label="Company Email"
            htmlFor="email"
            required
          >
            <Input
              id="email"
              name="email"
              placeholder="Enter company email"
              value={form.email ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>

          <Field
            label="Phone Number"
            htmlFor="phone_number"
            required
          >
            <Input
              id="phone_number"
              name="phone_number"
              placeholder="Enter company phone_number"
              value={form.phone_number ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>

          <Field
            label="Address"
            htmlFor="address"
            required
          >
            <Textarea
              id="address"
              name="address"
              placeholder="Enter company address."
              value={form.address ?? ""}
              onChange={(e) => handleChange(e, setForm)} />
          </Field>
        </div>
      </Modal>
    </>
  )
}