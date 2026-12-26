import Popover from "@/components/shared/Popover/Popover";
import Button from "../Button/Button";
import { LucideEllipsis } from "lucide-react";
import type { ToolbarProps } from "./Toolbar.types";
import { ANCHOR_STYLES } from "../_shared/system.constants";
import { COLORS } from "@/global/styles/ts/variables";
import { colord } from "colord";

const BACKGROUND_COLOR = COLORS.neutral350;
const FOREGROUND_COLOR = COLORS.neutral0;

const Toolbar = ({
    isOpen,
    setIsOpen,
    toolbarAnchor = 'rt',
    icon: Icon = LucideEllipsis,
    popoverAnchor = 'bottom',
    anchorPoint,
    children
}: ToolbarProps) => {
    return <div style={{ position: 'absolute', ...ANCHOR_STYLES[toolbarAnchor] }}>
        <Popover
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            placement={popoverAnchor}
            anchorPoint={anchorPoint}
            key={anchorPoint ? 'point' : 'anchor'}
            triggerElement={
                <Button
                    size='sm'
                    color={colord(BACKGROUND_COLOR).toHsl()}
                    variant={isOpen ? 'accent' : 'outline'}
                >
                    <Icon
                        color={
                            colord(
                                isOpen
                                    ? FOREGROUND_COLOR
                                    : BACKGROUND_COLOR
                            ).toHslString()
                        }
                    />
                </Button>
            }
        >
            <div onClick={() => setIsOpen(false)}>
                {children}
            </div>
        </Popover>
    </div>
}

export default Toolbar;