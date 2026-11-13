import { useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import { BiPlus } from "react-icons/bi";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";

export default function Create() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} icon={BiPlus}>
        New Package
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create Package"
        description="Add a new package to your business."
        size="md"
        footer={
          <>
            <Button
              onClick={() => setOpen(false)}
              variant="secondary"
            >
              Cancel
            </Button>

            <Button
              onClick={() => setOpen(false)}
            >
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field
            label="Package Name"
            htmlFor="name"
            required
          >
            <Input id="name" name="name" placeholder="Enter package name."/>
          </Field>
        </div>
      </Modal>
    </>
  )
}