import { useEffect, useRef } from "react";

function isEditableTarget(target) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

/**
 * Registers a global keydown shortcut, e.g. useHotkey({ altKey: true, key: "i" }, handler).
 * Plain-key shortcuts (no modifiers) are ignored while typing in an input.
 */
export function useHotkey(combo, handler) {
  const handlerRef = useRef(handler);
  const { altKey = false, ctrlKey = false, metaKey = false, shiftKey = false, key } = combo;

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (!altKey && !ctrlKey && !metaKey && isEditableTarget(event.target)) {
        return;
      }
      if (
        event.altKey === altKey &&
        event.ctrlKey === ctrlKey &&
        event.metaKey === metaKey &&
        event.shiftKey === shiftKey &&
        event.key.toLowerCase() === key.toLowerCase()
      ) {
        event.preventDefault();
        handlerRef.current?.(event);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [altKey, ctrlKey, metaKey, shiftKey, key]);
}
