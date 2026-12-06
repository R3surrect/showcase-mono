import type { JSONContent } from "@tiptap/core";
import type { HslColor } from "colord";

export interface NoteCardProps {
    label?: string;
    content: JSONContent;
    project?: {
        label: string;
        color: HslColor;
        emoji?: string;
    };
    task?: {
        label: string;
    };
    hasSurface?: boolean;
    toolbar?: React.ReactNode;
}