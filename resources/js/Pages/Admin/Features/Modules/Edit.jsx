import { useEffect, useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";

export default function Edit({ 
  open,
  module,
  onClose,
  onUpdate,
 }) {
  
  const [form, setForm] = useState({
    name: '',
  })

  useEffect(() => {
    if (module) {
      setForm((prev) => ({
        ...prev,
        name: module.name
      }))
    }
  }, [module])

  if (!module) {
    return null;
  }

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title="Edit Module"
        description="Edit your module here."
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
            label="Module Name"
            htmlFor="name"
            required
          >
            <Input
              id="name"
              name="name"
              placeholder="Enter module name"
              value={form.name ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>
        </div>
      </Modal>
    </>
  )
}