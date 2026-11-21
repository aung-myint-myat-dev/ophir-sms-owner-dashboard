import { useState } from "react";
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import { BiMinus, BiPlus } from "react-icons/bi";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import Textarea from "../../Components/Ui/Textarea";
import FileInput from "../../Components/Ui/FileInput";

export default function Create() {
  const [open, setOpen] = useState(false);
  const [branchCount, setBranchCount] = useState(1);

  const handleIncreaseBranchCount = () => {
    setBranchCount((prev) => prev + 1);
  }

  const handleDecreaseBranchCount = () => {
    setBranchCount((prev) => Math.max(prev - 1, 1))
  }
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

          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Branch"
              htmlFor="branch"
            >
              <div className="flex gap-2">
                <Button onClick={handleDecreaseBranchCount} variant="outline">
                  <BiMinus />
                </Button>
                <Input id="branch" name="branch" placeholder="Enter branch." type="number" min="0" value={branchCount} className="text-center" />
                <Button onClick={handleIncreaseBranchCount} variant="outline">
                  <BiPlus />
                </Button>
              </div>
            </Field>

            <Field
              label="Price"
              htmlFor="price"
            >
              <Input disabled={branchCount === 1} id="price" name="price" placeholder="Enter price." />
            </Field>
          </div>

          <Field
            label="Logo"
            htmlFor="logo"
            required
          >
            <FileInput
              accept="image/*"
              error="Please select an image"
            />
          </Field>
        </div>
      </Modal>
    </>
  )
}