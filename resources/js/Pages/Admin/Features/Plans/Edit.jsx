import { useEffect, useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";

export default function Edit({ 
  open,
  plan,
  onClose,
  onUpdate,
 }) {
  
  const [form, setForm] = useState({
    name: '',
  })

  useEffect(() => {
    if (plan) {
      setForm((prev) => ({
        ...prev,
        name: plan.name
      }))
    }
  }, [plan])

  if (!plan) {
    return null;
  }

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title="Edit Plan"
        description="Edit your plan here."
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
            label="Plan Name"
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
        </div>
      </Modal>
    </>
  )
}