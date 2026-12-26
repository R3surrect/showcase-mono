import type { ReactNode } from "react";
import type { Anchors, MotionDivUiRefComponent } from "../_shared/system.types";
import type { Placement } from "@floating-ui/react";
import type { LucideIcon } from "lucide-react";
import type { AnchorPoint } from "@/components/shared/Popover/Popover.types";

export interface ToolbarProps extends Omit<MotionDivUiRefComponent, 'id'> {
    id?: number;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    
    children: ReactNode;
    toolbarAnchor?: Anchors;
    popoverAnchor?: Placement;
    icon?: LucideIcon;
    anchorPoint?: AnchorPoint;
}