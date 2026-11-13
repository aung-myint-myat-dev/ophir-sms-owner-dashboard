import { useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import { BiPlus } from "react-icons/bi";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import Textarea from "../../Components/Ui/Textarea";

export default function Create() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} icon={BiPlus}>
        New Company
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create Company"
        description="Add a new company to your business."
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
            label="Company Name"
            htmlFor="name"
            required
          >
            <Input id="name" name="name" placeholder="Enter company name." />
          </Field>

          <Field
            label="Company Email"
            htmlFor="email"
            required
          >
            <Input id="email" name="email" placeholder="Enter company email." />
          </Field>

          <Field
            label="Phone Number"
            htmlFor="phone"
            required
          >
            <Input id="phone" name="phone_number" placeholder="Enter company phone number." />
          </Field>

          <Field
            label="Address"
            htmlFor="address"
            required
          >
            <Textarea id="address" name="address" placeholder="Enter company address." />
          </Field>
        </div>
      </Modal>
    </>
  )
}