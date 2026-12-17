import type { HslColor } from "colord";
import type { ReactNode } from "react";

interface BaseOptionType {
    id: number;
    color?: HslColor;
}

interface DefaultOptionType {
    variant?: 'default';
    emoji?: string | null;
    label: string;
}

interface CustomOptionType {
    variant: 'custom';
    children: ReactNode;
}

export type OptionType = BaseOptionType & (DefaultOptionType | CustomOptionType);