import Button from "@/components/entities/Button/Button";
import Stack from "@/components/entities/Stack/Stack";
import { Editor, useEditorState } from "@tiptap/react";
import { toolbarButtons } from "./EditorToolbar.constants";

const EditorToolbar = ({ editor }: { editor: Editor }) => {
    const buttonsState = useEditorState({
        editor,
        selector: () => Object.fromEntries(
            toolbarButtons.map(({ id, isActive, canRun }) => [
                id,
                {
                    isActive: isActive?.(editor) ?? false,
                    isDisabled: canRun ? !canRun(editor) : false,
                },
            ])
        ),
    });

    return <Stack
        direction='row'
        gap='sm'
        justify='space-evenly'
        wrap
    >
        {toolbarButtons.map(({ id, label, icon: Icon, run }) =>
            <Button
                key={id}
                type="button"
                size='sm'
                title={label}
                aria-label={label}
                variant={buttonsState[id].isActive ? 'accent' : 'outline'}
                disabled={buttonsState[id].isDisabled}
                onClick={() => run(editor)}
            >
                <Icon size="14" color={buttonsState[id].isActive ? 'var(--neutral-100)' : 'var(--neutral-350)'} />
            </Button>
        )}
    </Stack>
}

export default EditorToolbar;