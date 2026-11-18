import { useState } from "react";
import { DeleteConfirmationContext } from "../Contexts/DeleteConfirmationContext";
import Modal from "../Components/Ui/Modal";
import Button from "../Components/Ui/Button";

export default function DeleteConfirmationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [config, setConfig] = useState(null)

  const requestConfirmation = (
    title = "Are you sure want to delete",
    description = "This action cannot be undone.",
    onConfirm
  ) => {
    setIsOpen(true)
    setConfig({
      title,
      description,
      onConfirm,
    })
  }

  const closeConfirmation = () => {
    setIsOpen(false)
    setConfig(null)
  }

  const handleConfirm = async () => {
    if (!config?.onConfirm) {
      closeConfirmation();
      return;
    }

    await config.onConfirm();
    closeConfirmation();
  }

  return (
    <DeleteConfirmationContext.Provider
      value={{
        isOpen,
        config,
        requestConfirmation,
        closeConfirmation,
        handleConfirm,
      }}>
      {children}
      <Modal
        open={isOpen}
        onClose={closeConfirmation}
        title={config?.title ?? 'Title'}
        description={config?.description ?? 'Descrription'}
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={closeConfirmation}>Cancel</Button>
            <Button variant="destructive" onClick={handleConfirm}>Confirm</Button>
          </>
        }
      />
    </DeleteConfirmationContext.Provider>
  )
}