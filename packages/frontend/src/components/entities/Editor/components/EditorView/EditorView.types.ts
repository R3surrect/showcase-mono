import type { Overflows } from "@/components/entities/_shared/system.types";
import type { Editor } from "@tiptap/core";
import type { EditorContentProps } from "@tiptap/react";

export type EditorViewProps = {
    editor: Editor;
    compact?: boolean;
    overflow?: Overflows;
} & Omit<EditorContentProps, 'style' | 'className'>;

export interface EditorVars {
    overflow: string;
};