import type { BaseAlignment, Justify } from "@components/entities/_shared/system.types";
import type { HTMLMotionProps } from "motion/react";
import type { Variants } from "@components/entities/Surface/Surface.types";
import type { LucideIcon } from "lucide-react";

export interface DashboardStatBlockFullProps extends Omit<HTMLMotionProps<'div'>, 'style' | 'className'> {
    label: string;
    isAnimated?: boolean;
    value: string | number;
    valueLabel?: string;
    subtitle: string;
    alignment?: BaseAlignment;
    icon: LucideIcon;
    color: string;
    justify?: Justify;
    variant?: Variants;
    iconPosition?: Omit<BaseAlignment, 'center'>;
    iconHasContainer?: boolean;
}

export interface IconColor extends React.CSSProperties {
    '--icon-color': string;
}
