import { useCallback, useState } from "react";

import { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";

import { useAttributes } from "@/hooks/useAttributes";
import LinkEditBlock from "./components/LinkEditBlock";
import LinkViewBlock from "./components/LinkViewBlock";
import { CustomeLink } from "./CustomeLink";

export interface BubbleMenuLinkProps {
  editor: Editor;
}

export function CustomeRichTextBubbleLink({ editor }: BubbleMenuLinkProps) {
  const [showEdit, setShowEdit] = useState(false);
  const attrs = useAttributes<any>(editor, CustomeLink.name);
  const link = attrs?.href;

  const shouldShow = useCallback(({ editor }: { editor: Editor }) => {
    const isActive = editor.isActive(CustomeLink.name);
    return isActive;
  }, []);

  const onSetLink = (url: string, text?: string, openInNewTab?: boolean) => {
    const selection = editor.state.selection;
    const { from } = selection;

    const insertedLength = text?.length ?? 0;
    const newTo = from + insertedLength;

    editor
      .chain()
      .extendMarkRange("link")
      .insertContent({
        type: "text",
        text,
        marks: [
          {
            type: "link",
            attrs: {
              href: url,
              target: openInNewTab ? "_blank" : "",
            },
          },
        ],
      })
      .setLink({ href: url })
      .setTextSelection({ from, to: newTo }) // 👈 Select inserted text
      .focus()
      .run();

    setShowEdit(false);
  };

  const unSetLink = useCallback(() => {
    editor.chain().extendMarkRange("link").unsetLink().focus().run();
    setShowEdit(false);
  }, [editor]);

  const onClose = () => {
    setShowEdit(false);
  };

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: "bottom", offset: 8, flip: true }}
      pluginKey={"RichTextBubbleLink"}
      shouldShow={shouldShow}
    >
      <>
        {showEdit ? (
          <div className="richtext-flex richtext-items-center richtext-gap-2 richtext-rounded-md  !richtext-border !richtext-border-solid !richtext-border-border richtext-bg-popover richtext-p-4 richtext-text-popover-foreground richtext-shadow-md richtext-outline-none">
            <LinkEditBlock
              editor={editor}
              onClose={onClose}
              onSetLink={onSetLink}
            />
          </div>
        ) : (
          <div className="richtext-flex richtext-items-center richtext-gap-2 richtext-rounded-md  !richtext-border !richtext-border-solid !richtext-border-border richtext-bg-popover richtext-p-1 richtext-text-popover-foreground richtext-shadow-md richtext-outline-none">
            <LinkViewBlock
              editor={editor}
              link={link}
              onClear={unSetLink}
              onEdit={() => {
                setShowEdit(true);
              }}
            />
          </div>
        )}
      </>
    </BubbleMenu>
  );
}
