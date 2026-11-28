import { BiLoader } from "react-icons/bi"
import Button from "../../Components/Ui/Button"
import Field from "../../Components/Ui/Field"
import Modal from "../../Components/Ui/Modal"
import useModuleForm from "./hooks/use-module-form"
import Input from "../../Components/Ui/Input"
import { handleChange } from "../../lib/utils"
import { EMPTY_MODULE_FORM, EMPTY_MODULE_FORM_ERRORS } from "./constants"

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
    handleSubmit,
  } = useModuleForm()

  const handleClose = () => {
    setForm(EMPTY_MODULE_FORM)
    setErrors(EMPTY_MODULE_FORM_ERRORS)
    onClose()
  }

  const handleSave = async () => {
    const success = await handleSubmit(onSuccess);
    if (success) handleClose();
  }

  if (!isOpen) return null;

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title="Create Module"
      description="Add a new module to your business."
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
        <Field label="Module Name" htmlFor="name" required error={errors.name}>
          <Input
            id="name"
            name="name"
            value={form?.name ?? ""}
            onChange={(e) => handleChange(e, setForm)}
            placeholder="Enter module name."
          />
        </Field>
      </div>
    </Modal>
  );
}
