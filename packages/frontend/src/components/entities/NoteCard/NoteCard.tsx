import { LucideFileText } from "lucide-react"
import { colord } from "@lib/colord"
import Stack from "../Stack/Stack"
import Text from "../Text/Text"
import SegmentedPicker from "../SegmentedPicker/SegmentedPicker"
import Surface from "../Surface/Surface"
import type { NoteCardProps } from "./NoteCard.types"
import Tag from "../Tag/Tag"
import EditorView from "../Editor/components/EditorView/EditorView"
import { useEditor } from "@tiptap/react"
import { baseExtensions } from "@showcase-mono/backend/shared/editor/editor.extensions"

const NoteCard = (props: NoteCardProps) => {
    const { hasSurface = true } = props;
    const isCardCompact = props.label || props.project || props.task;

    const editor = useEditor({
        immediatelyRender: true,
        content: props.content,
        editable: false,
        extensions: baseExtensions,
        editorProps: {
            attributes: {
                style: 'outline: none;',
            },
        },
    });

    const componentRender = <>
        {
            props.label ?
                <Stack direction='row' justify='space-between'>
                    <Stack direction='row' gap='sm' align='center'>
                        <LucideFileText size="24" color="var(--warm-green-500)" style={{ flexShrink: 0 }} />
                        <Text truncate size={5} color="var(--warm-green-700)" weight='bolder'>{props.label}</Text>
                    </Stack>
                    {props.toolbar}
                </Stack>
                : props.toolbar
        }
        <EditorView editor={editor} compact={true} />
        <Stack gap='sm'>
            {
                props.task &&
                <SegmentedPicker label='Task:' justify='space-between'>
                    <Text width='fit-content' weight='bold' color='var(--warm-green-700)'>{props.task.label}</Text>
                </SegmentedPicker>
            }
            {
                props.project &&
                <SegmentedPicker label='Project:' justify='space-between'>
                    <Tag color={props.project.color} type="priority">
                        <Text
                            width='fit-content'
                            weight='bold'
                            color={
                                colord(props.project.color).contrast("#ffffff")
                                    >= colord(props.project.color).contrast("#1a1a1a")
                                    ? "var(--monochrome-100)"
                                    : "var(--monochrome-800)"
                            }
                        >
                            {props.project.label}
                        </Text>
                    </Tag>
                </SegmentedPicker>
            }
        </Stack>
    </>;


    const stackWrapperComponent = <>
        {
            isCardCompact ?
                <Stack direction='column'>
                    {componentRender}
                </Stack>
                : componentRender
        }
    </>
        ;

    return hasSurface
        ? <Surface
            data-interactive
            cornerRadius="sm"
            overflow="hidden"
            height='33vh'
            padding='none'
        >
            {stackWrapperComponent}
        </Surface>
        : stackWrapperComponent
}

export default NoteCard;