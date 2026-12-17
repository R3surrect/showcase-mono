import type { HslColor } from "colord";
import type { LucideIcon } from "lucide-react";

export interface ToolbarItemProps {
    icon: LucideIcon;
    label: string;
    color?: HslColor;
    isSolid?: boolean;
    onClick?: () => void;
}