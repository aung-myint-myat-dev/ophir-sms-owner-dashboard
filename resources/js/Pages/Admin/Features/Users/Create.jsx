import { useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import { BiPlus } from "react-icons/bi";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import Select, { SelectOption } from "../../Components/Ui/Select";

export default function Create() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} icon={BiPlus}>
        New User
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create User"
        description="Add a new user to your business."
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
            <Input id="name" name="name" placeholder="Enter name." />
          </Field>

          <Field
            label="Username"
            htmlFor="username"
            required
          >
            <Input id="username" name="username" placeholder="Enter username." />
          </Field>

          <Field
            label="Email"
            htmlFor="email"
            required
          >
            <Input id="email" name="email" placeholder="Enter email." />
          </Field>
        </div>
      </Modal>
    </>
  )
}