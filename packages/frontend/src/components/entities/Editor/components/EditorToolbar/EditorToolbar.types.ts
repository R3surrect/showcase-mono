import type { Editor } from "@tiptap/core";
import type { LucideIcon } from "lucide-react";

export type ToolbarButton = {
    id: string;
    label: string;
    icon: LucideIcon;
    run: (editor: Editor) => void;
    isActive?: (editor: Editor) => boolean;
    canRun?: (editor: Editor) => boolean;
};