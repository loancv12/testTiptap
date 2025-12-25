import { Editor } from "@tiptap/react";
import { useMemo } from "react";

export function useExtension(extensionName: string, editor?: Editor) {
  console.log("🚀 ~ useExtension ~ extensionName:", extensionName, editor);
  return useMemo(() => {
    if (!editor) {
      return null;
    }
    const extension = editor.extensionManager.extensions.find(
      (extension) => extension.name === extensionName
    );

    return extension;
  }, [editor, extensionName]);
}
