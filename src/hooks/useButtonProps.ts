import { Editor } from "@tiptap/react";
import { useMemo } from "react";

import { useExtension } from "@/hooks/useExtension";

export function useButtonProps(extensionName: string, editor: Editor) {
  const extension = useExtension(extensionName, editor);
  console.log("🚀 ~ useButtonProps ~ extension:", extensionName, extension);

  return useMemo(() => {
    if (!editor || !extension) {
      return null;
    }

    const { button } = extension.options;

    if (!button || typeof button !== "object") {
      return null;
    }

    const buttonProps = button({
      editor,
      extension,
    });

    return buttonProps;
  }, [editor, extension]);
}
