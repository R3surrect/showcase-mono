import Popover from "@/components/shared/Popover/Popover";
import Button from "../Button/Button";
import { LucideEllipsis } from "lucide-react";
import { useState } from "react";
import type { ToolbarProps } from "./Toolbar.types";
import { ANCHOR_STYLES } from "../_shared/system.constants";

const Toolbar = ({
    toolbarAnchor = 'rt',
    icon: Icon = LucideEllipsis,
    popoverAnchor = 'bottom',
    children
}: ToolbarProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return <div
        style={{
            position: 'absolute',
            ...ANCHOR_STYLES[toolbarAnchor]
        }}
    >
        <Popover
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            placement={popoverAnchor}
            triggerElement={
                <Button size='sm' variant='outline'>
                    <Icon />
                </Button>
            }
        >
            {children}
        </Popover>
    </div>
}

export default Toolbar;