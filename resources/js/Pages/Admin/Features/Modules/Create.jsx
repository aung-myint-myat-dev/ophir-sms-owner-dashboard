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
        New Module
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create Module"
        description="Add a new module to your business."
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
            label="Module Name"
            htmlFor="name"
            required
          >
            <Input id="name" name="name" placeholder="Enter module name."/>
          </Field>
        </div>
      </Modal>
    </>
  )
}