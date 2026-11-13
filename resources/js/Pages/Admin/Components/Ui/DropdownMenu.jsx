
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function DropdownMenu({
  trigger,
  align = "right",
  children,
}) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  const updatePosition = () => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();

    setPosition({
      top: rect.bottom + 8,
      left: align === "right" ? rect.right : rect.left,
    });
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        !menuRef.current?.contains(event.target) &&
        !triggerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, align]);

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-block"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();

          if (!open) updatePosition();

          setOpen((prev) => !prev);
        }}
      >
        {trigger}
      </div>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              transform: align === "right" ? "translateX(-100%)" : "none",
            }}
            className="z-[9999] min-w-36 overflow-hidden rounded-lg border border-border bg-popover py-1.5 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95"
          >
            <div role="button" onClick={() => setOpen(false)}>
            {children}

            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export function DropdownMenuItem({
  children,
  variant,
  className = "",
  ...props
}) {
  return (
    <div
      {...props}
      role="button"
      className={`flex w-full items-center gap-2.5 px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer
        ${variant === "destructive"
          ? "text-destructive hover:bg-destructive/10"
          : "text-popover-foreground hover:bg-accent hover:text-accent-foreground"
        }
        ${className}`}
    >
      {children}
    </div>
  );
}
