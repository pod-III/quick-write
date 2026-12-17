import { useCallback, useEffect, useState } from "react";
import { createId, loadNotes, saveNotes } from "../utils/storage";

export function useNotes() {
  const [notes, setNotes] = useState(loadNotes);

  // Persist every change, including in-progress edits.
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((content) => {
    const trimmed = content.trim();
    if (!trimmed) return false;
    const note = {
      id: createId(),
      content: trimmed,
      createdAt: Date.now(),
    };
    setNotes((prev) => [note, ...prev]);
    return true;
  }, []);

  const updateNote = useCallback((id, content) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, content } : note))
    );
  }, []);

  const saveNote = useCallback((id, content) => {
    const trimmed = content.trim();
    setNotes((prev) => {
      if (!trimmed) {
        return prev.filter((note) => note.id !== id);
      }
      return prev.map((note) =>
        note.id === id
          ? { ...note, content: trimmed, updatedAt: Date.now() }
          : note
      );
    });
  }, []);

  const removeNote = useCallback((id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return { notes, addNote, updateNote, saveNote, removeNote };
}
