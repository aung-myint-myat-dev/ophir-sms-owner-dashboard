
import Button from "../../Components/Ui/Button";
import Modal from "../../Components/Ui/Modal";
import Field from "../../Components/Ui/Field";
import Input from "../../Components/Ui/Input";
import { handleChange } from "../../lib/utils";
import { BiLoader } from "react-icons/bi";
import { EMPTY_PLAN_FORM, EMPTY_PLAN_FORM_ERRORS } from "./constants";
import usePlanForm from "./hooks/use-plan-form";

export default function Create({
  isOpen,
  onClose,
  onSuccess,
}) {
  const {
    form,
    setForm,
    errors,
    setErrors,
    loading,
    handleSubmit
  } = usePlanForm()

  const handleClose = () => {
    setForm(EMPTY_PLAN_FORM)
    setErrors(EMPTY_PLAN_FORM_ERRORS)
    onClose()
  }

  const handleSave = async () => {
    const success = await handleSubmit(onSuccess);
    if (success) handleClose();
  }

  if(!isOpen) return null;

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title="Create Plan"
      description="Add a new plan to your business."
      size="md"
      footer={
        <>
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>

          <Button
            onClick={handleSave}
          >
            {loading && (
              <BiLoader className="animate-spin" />
            )}

            {loading ? 'Saving...' : 'Save'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Plan Name" htmlFor="name" required error={errors.name}>
          <Input
            id="name"
            name="name"
            value={form?.name ?? ""}
            onChange={(e) => handleChange(e, setForm)}
            placeholder="Enter plan name."
          />
        </Field>
      </div>
    </Modal>
  );
}
