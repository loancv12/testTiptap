import { useState } from "react";

import { ActionButton } from "@/app/ActionButton";
import { useToggleActive } from "@/hooks/useActive";
import { useButtonProps } from "@/hooks/useButtonProps";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import type { Editor } from "@tiptap/react";
import { CustomeLink } from "../CustomeLink";
import LinkEditBlock from "./LinkEditBlock";

export function CustomeRichTextLink({ editor }: { editor: Editor }) {
  const [open, setOpen] = useState(false);
  const buttonProps = useButtonProps(CustomeLink.name, editor);
  console.log(
    "🚀 ~ CustomeRichTextLink ~ buttonProps:",
    CustomeLink,
    editor,
    buttonProps
  );

  const { isActive, icon, tooltip, target, action } =
    buttonProps?.componentProps ?? {};

  const { dataState, editorDisabled, update } = useToggleActive(
    isActive,
    editor
  );

  function onSetLink(link: string, text?: string, openInNewTab?: boolean) {
    if (editorDisabled) return;

    if (action) {
      action({ link, text, openInNewTab });
      setOpen(false);
      update();
    }
  }

  if (!buttonProps) {
    return <></>;
  }

  return (
    <Popover modal onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        asChild
        data-state={dataState ? "on" : "off"} // active background control
        disabled={editorDisabled}
      >
        <ActionButton
          dataState={dataState}
          disabled={editorDisabled}
          tooltip={tooltip}
        >
          ActionButton
        </ActionButton>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="richtext-w-full"
        hideWhenDetached
        side="bottom"
      >
        <LinkEditBlock
          editor={editor}
          onSetLink={onSetLink}
          open={open}
          target={target}
        />
      </PopoverContent>
    </Popover>
  );
}
