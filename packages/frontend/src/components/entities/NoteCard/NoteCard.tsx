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
import stylesObj from './NoteCard.module.css';

const NoteCard = (props: NoteCardProps) => {
    console.log(props.label);
    const { hasSurface = true } = props;
    const hasInfo = props.label || props.project || props.task;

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

    return hasSurface
        ? <Surface
            data-interactive
            cornerRadius="sm"
            overflow="hidden"
            height='20rem'
            padding='none'
        >
            <div className={stylesObj.noteCard}>
                <EditorView editor={editor} compact overflow="hidden" />
                {hasInfo && <div className={stylesObj.infoOverlay}>
                    <Stack direction="column" align="center" justify="center">
                        {
                            props.label &&
                            <Stack direction='row' justify='space-between'>
                                <Stack direction='row' gap='sm' align='center'>
                                    <LucideFileText size="24" color="var(--warm-green-500)" style={{ flexShrink: 0 }} />
                                    <Text truncate size={5} color="var(--warm-green-700)" weight='bolder'>Label: {props.label}</Text>
                                </Stack>
                                {props.toolbar}
                            </Stack>
                        }
                        {
                            props.task &&
                            <SegmentedPicker label='Task:' justify='space-between'>
                                <Text width='fit-content' weight='bold' color='var(--warm-green-700)'>Task: {props.task.label}</Text>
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
                </div>}
            </div>
        </Surface>
        : <EditorView editor={editor} compact overflow="hidden" />
}

export default NoteCard;