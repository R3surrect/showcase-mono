import { getBackgroundColor, getForegroundColor } from "@lib/colord";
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

const NoteCard = (props: NoteCardProps) => {
    const { hasSurface = true, forceHover = false } = props;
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

    return hasSurface ?
        <div
            className={stylesObj.noteCard}
            onContextMenu={
                (e) => {
                    e.preventDefault();
                    props?.onRightClick?.({ x: e.clientX, y: e.clientY })
                }}
        >
            <Surface
                cornerRadius="sm"
                overflow="hidden"
                height="20rem"
                padding="sm"
                position="relative"
            >
                <EditorView
                    editor={editor}
                    overflow="hidden"
                    compact
                />
                <div className={stylesObj.infoOverlay} data-force-hover={forceHover}>
                    {props.toolbar}
                    <Stack
                        direction="column"
                        justify="center"
                        height="max"
                        align="center"
                    >
                        {
                            !hasInfo && (
                                <Stack direction="row" justify="center">
                                    <Text size={4} color="var(--monochrome-200)">
                                        No additional info
                                    </Text>
                                </Stack>
                            )
                        }
                        {
                            hasInfo &&
                            <Stack direction="row" justify="center">
                                <Text
                                    truncateAfter={3}
                                    size={4}
                                    color="var(--monochrome-200)"
                                    weight="bold"
                                    truncate
                                    wrap
                                >
                                    {props.label || "No label"}
                                </Text>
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
                                    color={"var(--monochrome-200)"}
                                    weight="bolder"
                                >
                                    Task:
                                </Text>
                                <Text
                                    align="center"
                                    width="fit-content"
                                    size={5}
                                    weight="bold"
                                    color="var(--monochrome-200)"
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
                                    color="var(--monochrome-200)"
                                    weight="bolder"
                                >
                                    Project:
                                </Text>
                                {
                                    props.project ?
                                        <Tag
                                            color={getBackgroundColor(props.project.color).toHsl()}
                                            type="priority"
                                        >
                                            <Text
                                                width="fit-content"
                                                weight="bold"
                                                color={getForegroundColor(props.project.color).toHslString()}
                                            >
                                                {props.project.label}
                                            </Text>
                                        </Tag>
                                        : <Text
                                            width="fit-content"
                                            weight="bold"
                                            color='var(--monochrome-200)'
                                        >
                                            No project
                                        </Text>
                                }
                            </Grid>
                        </Stack>
                    </Stack>
                </div>
                <div className={stylesObj.fade}></div>
            </Surface>
        </div>
        : <div
            className={stylesObj.wrapper}
            onContextMenu={(e) => {
                e.preventDefault();
                props?.onRightClick?.({ x: e.clientX, y: e.clientY })
            }}
        >
            {props.toolbar}
            <EditorView
                editor={editor}
                compact
                overflow="hidden"
            />
        </div>
};

export default NoteCard;
