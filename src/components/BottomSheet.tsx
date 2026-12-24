import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type BottomSheetProps = {
  open: boolean;
  title: string;
  closeLabel?: string;
  onClose: () => void;
  children: ReactNode;
};

export function BottomSheet({
  open,
  title,
  closeLabel = "Close dialog",
  onClose,
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="sheet-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <button
          type="button"
          className="sheet__close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          ×
        </button>
        <h3 className="sheet__title">{title}</h3>
        {children}
      </div>
    </div>,
    document.body,
  );
}
