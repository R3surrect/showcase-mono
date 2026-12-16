import dayjs from "dayjs"
import { colord, getBackgroundColor, getForegroundColor } from "@lib/colord"
import Stack from "../Stack/Stack"
import Surface from "../Surface/Surface"
import Tag from "../Tag/Tag"
import Text from "../Text/Text"
import type { TaskCardProps } from "./TaskCard.types"
import { useGetTagByIdQuery } from "@/queries/tags/tags.query"
import { DEFAULT_HSL_COLOR } from "../_shared/system.constants"
import SegmentedPicker from "../SegmentedPicker/SegmentedPicker"

const TaskCard = (props: TaskCardProps) => {
    const { hasSurface = true } = props;
    const { data: statusTag } = useGetTagByIdQuery(props.statusTagId);
    const { data: priorityTag } = useGetTagByIdQuery(props.priorityTagId);

    const Component = <Stack gap="lg" width="max">
        <Stack
            direction="row"
            justify="space-between"
            align="center"
            gap="sm"
        >
            <Text
                weight="bolder"
                color="var(--neutral-850)"
                size={4}
            >
                {props.label}
            </Text>
            <Stack
                direction="row"
                gap="sm"
                align="center"
            >
                {
                    statusTag && <Tag
                        data-interactive
                        {...statusTag}
                        type="default"
                        hasStroke={false}
                        // isSystem={statusTag.category.toLowerCase().trim() === 'system'}
                        variant='default'
                        width="130px"
                    >
                        <Text
                            color={colord(statusTag.color).saturate(-0.3).darken(0.1).toHslString()}
                            as="span"
                            title={statusTag.label}
                            size={6}
                            weight="bolder"
                        >
                            {statusTag.label}
                        </Text>
                    </Tag>
                }
                {
                    priorityTag && <Tag
                        data-interactive
                        {...priorityTag}
                        isSystem={priorityTag.category.toLowerCase().trim() === 'system'}
                        color={getBackgroundColor(priorityTag.color).toHsl()}
                        width="130px"
                    >
                        <Text
                            color={getForegroundColor(priorityTag.color).toHslString()}
                            as="span"
                            title={priorityTag.label}
                            size={6}
                            weight="bold"
                        >
                            {priorityTag.label}
                        </Text>
                    </Tag>
                }
                {
                    props.deadline && <Text
                        color={colord(DEFAULT_HSL_COLOR.color).toHslString()}
                        size={6}
                        weight="bold"
                    >
                        {dayjs(props.deadline).locale('ru').format('DD MMM YYYY | HH:MM')}
                    </Text>
                }
                {props.toolbar}
            </Stack>
        </Stack>
        <Stack
            direction="column"
            gap="lg"
        >
            <Text
                color="var(--neutral-750)"
                size={6}
                weight="bold"
            >
                {props.details}
            </Text>
            {
                props.tags.length > 0 && <Stack direction="row" gap="sm">
                    <SegmentedPicker>
                        {
                            props.tags.map((tag) => (
                                <Tag
                                    isEditable
                                    onDeleteAction={() => props?.onTagDelete?.(props.id, tag.id)}
                                    onEditAction={() => console.log('delete')}
                                    key={tag.id}
                                    id={tag.id}
                                    color={getBackgroundColor(tag.color).toHsl()}
                                    type="default"
                                >
                                    <Text
                                        size={6}
                                        weight="bold"
                                        color={getForegroundColor(tag.color).toHslString()}
                                    >
                                        {tag.label}
                                    </Text>
                                </Tag>
                            ))
                        }
                    </SegmentedPicker>
                </Stack>
            }
        </Stack>
    </Stack>

    return (
        hasSurface
            ? <Surface isAnimated data-interactive > {Component} </Surface >
            : Component
    )
}

export default TaskCard;