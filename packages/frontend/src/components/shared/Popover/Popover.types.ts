import type { Placement } from "@floating-ui/react";
import type { ReactNode } from "react";

export interface AnchorPoint { x: number; y: number; }

export interface PopoverProps {
    triggerElement: ReactNode;
    children: ReactNode;
    defaultOpen?: boolean;
    placement?: Placement;
    isOpen: boolean;
    anchorPoint?: AnchorPoint;
    setIsOpen: (open: boolean) => void;
}