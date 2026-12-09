import { colord } from "@lib/colord";
import Stack from "../Stack/Stack";
import Text from "../Text/Text";
import Surface from "../Surface/Surface";
import type { NoteCardProps } from "./NoteCard.types";
import Tag from "../Tag/Tag";
import EditorView from "../Editor/components/EditorView/EditorView";
import { useEditor } from "@tiptap/react";
import { baseExtensions } from "@showcase-mono/backend/shared/editor/editor.extensions";
import stylesObj from "./NoteCard.module.css";
import Grid from "../Grid/Grid";
import { DEFAULT_HSL_COLOR } from "../_shared/system.constants";

const NoteCard = (props: NoteCardProps) => {
    const { hasSurface = true } = props;
    const hasInfo = props.label || props.project || props.task;

    const editor = useEditor({
        immediatelyRender: true,
        content: props.content,
        editable: false,
        extensions: baseExtensions,
        editorProps: {
            attributes: {
                style: "outline: none;",
            },
        },
    });

    return hasSurface ? (
        <Surface
            data-interactive
            cornerRadius="sm"
            overflow="hidden"
            height="20rem"
            padding="none"
        >
            <div className={stylesObj.noteCard}>
                <EditorView
                    editor={editor}
                    compact
                    overflow="hidden"
                />
                <div className={stylesObj.infoOverlay}>
                    <Stack
                        direction="column"
                        gap="lg"
                        align="stretch"
                        justify="center"
                        height="max"
                    >
                        {
                            !hasInfo && (
                                <Stack direction="row" justify="center">
                                    <Text size={4} color="var(--monochrome-700)">
                                        No additional info
                                    </Text>
                                </Stack>
                            )
                        }
                        {                        
                            hasInfo &&
                            <Stack direction="row" justify="center">
                                <Text
                                    truncate
                                    wrap
                                    truncateAfter={3}
                                    size={4}
                                    color={props.label ? "var(--monochrome-700)" : "var(--monochrome-500)"}
                                    weight="bolder"
                                >
                                    {props.label || "No label"}
                                </Text>
                                {props.toolbar}
                            </Stack>}
                        
                        <Stack
                            direction="column"
                            justify="center"
                            gap="sm"
                        >
                            <Grid
                                gap="none"
                                columns={2}
                                height="fit"
                                alignItems="center"
                                justifyItems="center"
                            >
                                <Text
                                    truncate
                                    wrap
                                    truncateAfter={3}
                                    size={5}
                                    color={"var(--monochrome-700)"}
                                    weight="bolder"
                                >
                                    Task:
                                </Text>
                                <Text
                                    align="center"
                                    width="fit-content"
                                    size={5}
                                    weight="bold"
                                    color={props.task ? "var(--monochrome-700)" : "var(--monochrome-500)"}
                                >
                                    {props?.task?.label ?? "No task"}
                                </Text>
                            </Grid>
                            <Grid
                                gap="none"
                                columns={2}
                                height="fit"
                                alignItems="center"
                                justifyItems="center"
                            >
                                <Text
                                    truncate
                                    wrap
                                    truncateAfter={3}
                                    size={5}
                                    color="var(--monochrome-700)"
                                    weight="bolder"
                                >
                                    Project:
                                </Text>
                                <Tag color={props?.project?.color ?? DEFAULT_HSL_COLOR.color} type="priority">
                                    <Text
                                        width="fit-content"
                                        weight="bold"
                                        color={
                                            !props.project 
                                                ? "var(--monochrome-100)"
                                                : (
                                                    colord(props.project.color).contrast("#ffffff") >=
                                                    colord(props.project.color).contrast("#1a1a1a")
                                                        ? "var(--monochrome-100)"
                                                        : "var(--monochrome-800)"
                                                )
                                        }
                                    >
                                        {props?.project?.label ?? 'No project'}
                                    </Text>
                                </Tag>
                            </Grid>
                        </Stack>
                    </Stack>
                </div>
            </div>
        </Surface>
    ) : (
        <EditorView
            editor={editor}
            compact
            overflow="hidden"
        />
    ); // ???
};

export default NoteCard;
