import { useEffect, type RefObject } from "react";

interface UseDisclosureFocusOptions {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  panelRef: RefObject<HTMLElement | null>;
}

export function useDisclosureFocus({
  isOpen,
  onClose,
  triggerRef,
  panelRef,
}: UseDisclosureFocusOptions): void {
  useEffect(() => {
    if (!isOpen) return;

    const isInsideDisclosure = (target: EventTarget | null): boolean => {
      if (!(target instanceof Node)) return false;
      const inTrigger = triggerRef.current?.contains(target) ?? false;
      const inPanel = panelRef.current?.contains(target) ?? false;
      return inTrigger || inPanel;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
      triggerRef.current?.focus();
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (!isInsideDisclosure(event.target)) {
        onClose();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isInsideDisclosure(event.target)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen, onClose, triggerRef, panelRef]);
}
