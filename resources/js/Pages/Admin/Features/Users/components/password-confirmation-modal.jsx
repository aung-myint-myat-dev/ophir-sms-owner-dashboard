import { useEffect, useState } from "react";
import Button from "../../../Components/Ui/Button";
import Field from "../../../Components/Ui/Field";
import Input from "../../../Components/Ui/Input";
import Modal from "../../../Components/Ui/Modal";
import { BiLoader } from "react-icons/bi";
import { verifyUserActionPassword } from "../libs/password-confirmation";

export default function PasswordConfirmationModal({ isOpen, action, onClose, onVerified }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPassword("");
      setError("");
      setLoading(false);
    }
  }, [isOpen, action]);

  const handleClose = () => {
    if (loading) return;
    setPassword("");
    setError("");
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!password) {
      setError("Password is required.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const isValid = await verifyUserActionPassword(password);
      if (!isValid) {
        setError("Incorrect password.");
        return;
      }
      setPassword("");
      onVerified();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title="Confirm Password"
      description={`Enter your password to continue with ${action === "delete" ? "deleting" : "editing"} this user.`}
      size="sm"
      footer={
        <>
          <Button type="button" onClick={handleClose} variant="secondary" disabled={loading}>Cancel</Button>
          <Button type="submit" form="user-password-confirmation" disabled={loading}>
            {loading && <BiLoader className="animate-spin" />}
            {loading ? "Verifying..." : "Continue"}
          </Button>
        </>
      }
    >
      <form id="user-password-confirmation" onSubmit={handleSubmit}>
        <Field label="Password" htmlFor="user-confirmation-password" required error={error}>
          <Input
            id="user-confirmation-password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError("");
            }}
            placeholder="Enter password"
            autoComplete="current-password"
            disabled={loading}
          />
        </Field>
      </form>
    </Modal>
  );
}
