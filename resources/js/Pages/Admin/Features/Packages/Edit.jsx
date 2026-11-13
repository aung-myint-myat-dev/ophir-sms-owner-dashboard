import { useEffect, useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";

export default function Edit({ 
  open,
  pkg,
  onClose,
  onUpdate,
 }) {
  
  const [form, setForm] = useState({
    name: '',
  })

  useEffect(() => {
    if (pkg) {
      setForm((prev) => ({
        ...prev,
        name: pkg.name
      }))
    }
  }, [pkg])

  if (!pkg) {
    return null;
  }

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title="Edit Package"
        description="Edit your package here."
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
            label="Package name"
            htmlFor="name"
            required
          >
            <Input
              id="name"
              name="name"
              placeholder="Enter package name"
              value={form.name ?? ""}
              onChange={(e) => handleChange(e, setForm)}
            />
          </Field>
        </div>
      </Modal>
    </>
  )
}