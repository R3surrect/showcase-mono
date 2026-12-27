import { EditorContent } from "@tiptap/react";
import stylesObj from './EditorView.module.css'
import type { EditorVars, EditorViewProps } from "./EditorView.types";
import Surface from "@/components/entities/Surface/Surface";
import clsx from "clsx";

const EditorView = ({
    editor,
    compact = false,
    overflow = 'scroll',
    height,
    ...props
}: EditorViewProps) => {
    const style: EditorVars = {
        overflow: overflow,
        "--editor-height": height,
    };

    const component = <EditorContent
        className={clsx(stylesObj.editorView, compact && stylesObj.compact)}
        editor={editor}
        style={style}
        {...props}
    />;

    return compact
        ? component
        : <Surface padding="md" cornerRadius="xs">
            {component}
        </Surface>
}

export default EditorView;