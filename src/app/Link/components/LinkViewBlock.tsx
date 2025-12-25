import { ActionButton } from "@/app/ActionButton";

interface IPropsLinkViewBlock {
  editor: any;
  link: string;
  onClear?: any;
  onEdit?: any;
}

function LinkViewBlock(props: IPropsLinkViewBlock) {
  return (
    <div className="richtext-flex richtext-flex-nowrap">
      <ActionButton
        disabled={!props?.link}
        icon="ExternalLink"
        tooltip="tooltip"
        tooltipOptions={{ sideOffset: 15 }}
        action={() => {
          window.open(props?.link, "_blank");
        }}
      />

      <ActionButton
        icon="Pencil"
        tooltip="edit tooltip"
        tooltipOptions={{ sideOffset: 15 }}
        action={() => {
          props?.onEdit();
        }}
      />
    </div>
  );
}

export default LinkViewBlock;
