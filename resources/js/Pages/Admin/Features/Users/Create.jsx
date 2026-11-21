import { useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import { BiPlus } from "react-icons/bi";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import Select, { SelectOption } from "../../Components/Ui/Select";
import { LuEye, LuEyeOff } from "react-icons/lu";

export default function Create() {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
          {/* COMPANY & ROLE SELECT */}
          <div className="grid grid-cols-2 gap-4">
            {/* COMPANY SELECT */}
            <Field
              label="Company"
              htmlFor="company"
              required
            >
              <Select
                placeholder="Select company"
              >
                <SelectOption value="admin"> Company 1 </SelectOption>
                <SelectOption value="customer"> Company 2 </SelectOption>
                <SelectOption value="employee"> Company 3 </SelectOption>
              </Select>
            </Field>

            {/* ROLE SELECT */}
            <Field
              label="Role"
              htmlFor="role"
              required
            >
              <Select
                id="role"
                placeholder="Select role"
              >
                <SelectOption value="admin"> Owner </SelectOption>
                <SelectOption value="customer"> User </SelectOption>
              </Select>
            </Field>
          </div>

          {/* NAME INPUT */}
          <Field
            label="Name"
            htmlFor="name"
            required
          >
            <Input id="name" name="name" placeholder="Enter name." />
          </Field>

          {/* USERNAME INPUT */}
          <Field
            label="Username"
            htmlFor="username"
            required
          >
            <Input id="username" name="username" placeholder="Enter username." />
          </Field>

          {/* EMAIL INPUT */}
          <Field
            label="Email"
            htmlFor="email"
            required
          >
            <Input
              id="email"
              name="email"
              placeholder="Enter email."
            />
          </Field>

          {/* PHONE INPUT */}
          <Field
            label="Phone"
            htmlFor="phone"
            required
          >
            <Input
              id="phone"
              name="phone"
              placeholder="Enter phone number."
            />
          </Field>

          {/* PASSWORD INPUT */}
          <Field
            label="Password"
            htmlFor="password"
            show
            required>
            <div className="flex items-center gap-1">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password." />

              <Button variant="outline" type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
              </Button>

            </div>
          </Field>
        </div>
      </Modal>
    </>
  )
}