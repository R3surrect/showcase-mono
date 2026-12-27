import type { HslColor } from "colord";
import type { HTMLMotionProps } from "motion/react";
import type { AxisSizeVariations } from "../_shared/system.types";

export interface Task {
    completed : number;
    pending   : number;
    overdue   : number;
    scheduled : number;
    inProgress: number;
}

export interface ProjectProps extends Omit<HTMLMotionProps<'div'>, 'color' | 'children' | 'id'> {
    id: number;
    emoji?: string | React.ReactNode;
    label: string;
    color?: HslColor;
    isPinned?: boolean;
    details?: string | null;
    hasSurface?: boolean;
    onPinClick: (projectId: number) => void;
    // width?: Axis | (string & {});
    width?: AxisSizeVariations;
    isCompactView?: boolean;
    // tasks: Task;
}

export interface ProjectVars extends React.CSSProperties {
    '--project-color'?: string;
}