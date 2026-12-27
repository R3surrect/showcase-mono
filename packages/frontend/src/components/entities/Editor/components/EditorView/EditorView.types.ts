import type { AxisSizeVariations, Overflows } from "@/components/entities/_shared/system.types";
import type { Editor } from "@tiptap/core";
import type { EditorContentProps } from "@tiptap/react";

export type EditorViewProps = {
    editor: Editor;
    compact?: boolean;
    overflow?: Overflows;
    height?: AxisSizeVariations;
} & Omit<EditorContentProps, 'style' | 'className'>;

export interface EditorVars {
    overflow: string;
    '--editor-height'?: string;
};