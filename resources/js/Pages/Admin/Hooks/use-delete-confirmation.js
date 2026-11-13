import { useCallback, useState } from "react";

export default function useDeleteConfirmation() {
  const [options, setOptions] = useState(null)
  const [resolver, setResolver] = useState(null)

  const confirm = useCallback((config = {}) => {
    setOptions(config);

    return new Promise((resolver) => {
      setResolver(() => resolver)
    })
  }, [])

  const handleClose = (result) => {
    resolver?.(result);
    setOptions(null)
    setResolver(null)
  }

  return {
    confirm,
    options,
    handleClose,
    isOpen: !!options
  }
}