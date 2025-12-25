import { Editor } from "@tiptap/react";
import { useEffect, useMemo, useState } from "react";

// isActive (can action) => false => disable true
//                       => true => disable false
const fnActiveDefault = () => false;

export function useActive(
  isActive = fnActiveDefault,
  editor: Editor | undefined
) {
  const [dataState, setDataState] = useState<any>(() => {
    const r = isActive();

    return typeof r === "boolean" ? !r : r;
  });

  useEffect(() => {
    if (!editor || !isActive) return;

    const listener = () => {
      const r = isActive();

      setDataState(typeof r === "boolean" ? !r : r);
    };

    listener();

    editor.on("selectionUpdate", listener);
    editor.on("transaction", listener);

    return () => {
      editor.off("selectionUpdate", listener);
      editor.off("transaction", listener);
    };
  }, [editor, isActive]);

  const disabled = useMemo(() => {
    if (!editor) return true;

    if (typeof dataState === "boolean") {
      return dataState;
    }

    return false;
  }, [editor, dataState]);

  const editorDisabled = useMemo(() => {
    return !editor;
  }, [editor]);

  return {
    disabled, // can not action, opacity < 1
    dataState, // true => show background, false => no background
    editorDisabled,
  };
}

/**
 * export type Mark =
  | "bold"
  | "italic"
  | "strike"
  | "code"
  | "underline"
  | "superscript"
  | "subscript"
 */
// isActive (can action) => false => disable false
//                       => true => disable false
export function useToggleActive(
  isActive = fnActiveDefault,
  editor: Editor | undefined = undefined
) {
  const [v, setUpdate] = useState({});

  const [dataState, setDataState] = useState(isActive());

  useEffect(() => {
    if (!editor || !isActive) return;

    const listener = () => {
      setDataState(isActive());
    };

    listener();

    editor.on("selectionUpdate", listener);

    return () => {
      editor.off("selectionUpdate", listener);
    };
  }, [v, editor, isActive]);

  const disabled = useMemo(() => {
    if (!editor) return true;

    return false;
  }, [editor]);

  const editorDisabled = useMemo(() => {
    return !editor;
  }, [editor]);

  return {
    disabled, // can not action, opacity < 1
    dataState, // true => show background, false => no background
    editorDisabled,
    update: () => setUpdate({}), // force update
  };
}
