import { LucideSearch, LucideTags } from "lucide-react";
import { DynamicIcon } from "lucide-react/dynamic";
import Stack from "@components/entities/Stack/Stack";
import { TAG_TYPE_CONFIGS } from "@showcase-mono/backend/routes/api/v1/templates/tags/tag.schema";

import Input from "@components/entities/Input/Input";
import Tag from "@components/entities/Tag/Tag";
import Surface from "@components/entities/Surface/Surface";
import Text from "@components/entities/Text/Text";
import { isValidLucideIcon } from "@components/entities/_shared/system.utils";
import Select from "@components/entities/Select/Select";
import type { TagListProps } from "./TagList.types";
import { colord } from "@lib/colord";
import useTagList from "./useTagList";

const TagList = (props: TagListProps) => {
    const {
        selectedType,
        isSelectTagType,
        setSelectedType,
        currentConfig,
        selectedTags,
        onTagClickHandler,
        isEditable
    } = useTagList(props);
    return (
        <div>
            <Stack
                direction='column'
                gap="md"
                height="fit-content"
            >
                <Stack
                    direction="row"
                    gap="md"
                    align="center"
                >
                    <Text
                        size={6}
                        color='var(--neutral-550)'
                        weight='bolder'
                    >Tags:
                    </Text>
                    <Input
                        placeholder="Search"
                        icon={LucideSearch}
                        hasEmojiPicker
                    />

                    <Select
                        name='type'
                        value={selectedType}
                        setValue={(val: string) => {
                            if (isSelectTagType(val)) setSelectedType(val);
                        }}
                    >
                        <option value="All">All</option>
                        {
                            TAG_TYPE_CONFIGS.map((item) => (
                                <option key={item.id} value={item.type}>
                                    {item.label}
                                </option>
                            ))
                        }
                    </Select>
                </Stack>

                <Stack
                    direction="column"
                    gap="md"
                    align="start"
                    width="max"
                >
                    <Surface width="max">
                        <Stack gap="md" width="max">
                            <Stack
                                direction="row"
                                align="center"
                                gap="sm"
                                width="max"
                            >
                                {
                                    currentConfig?.icon && isValidLucideIcon(currentConfig.icon)
                                        ? <DynamicIcon
                                                name={currentConfig.icon}
                                                color='var(--cold-blue-gray-400)'
                                                size={16}
                                        />
                                        : <LucideTags color='var(--cold-blue-gray-400)' size={16} />
                                }

                                <Text
                                    size={6}
                                    color='var(--cold-blue-gray-400)'
                                    weight='bolder'
                                >
                                    {currentConfig?.label ?? 'All Tags'}
                                </Text>
                            </Stack>

                            <Stack
                                direction="row"
                                gap="sm"
                                align="center"
                                wrap
                            >
                                {props.tags.map((item) => {
                                    const isTypeMatched = selectedType === 'All' || item.type === selectedType;
                                    if (!isTypeMatched) return null;

                                    const isSystem = item.category.trim().toLowerCase() === 'system';

                                    if (isSystem) {
                                        return <Tag
                                            key={item.id}
                                            isSystem={true}
                                            color={item.color}
                                            type={item.type}
                                            onClick={() => selectedTags && onTagClickHandler(item.id)}
                                            data-selected={selectedTags && selectedTags.includes(item.id)}
                                            isEditable={isEditable}
                                        >
                                            <Text
                                                color={
                                                    colord(item.color).contrast("#ffffff")
                                                        >= colord(item.color).contrast("#1a1a1a")
                                                        ? colord(item.color).toHslString()
                                                        : colord(item.color).toHslString()
                                                }
                                            >
                                                {item.label}
                                            </Text>
                                        </Tag>;
                                    }

                                    return <Tag
                                        id={item.id}
                                        isSystem={false}
                                        createdAt={item.createdAt}
                                        category={item.category}
                                        color={item.color}
                                        key={item.id}
                                        type={item.type}
                                        data-interactive
                                        onClick={() => selectedTags && onTagClickHandler(item.id)}
                                        data-selected={selectedTags && selectedTags.includes(item.id)}
                                        isEditable={isEditable}
                                        onDeleteAction={() => isEditable && props?.onDeleteAction?.(item.id)}
                                        onEditAction={() => isEditable && props?.onEditAction?.(item.id)}
                                    >
                                        <Text
                                            weight="bold"
                                            color={
                                                colord(item.color).contrast("#ffffff")
                                                    >= colord(item.color).contrast("#1a1a1a")
                                                    ? colord(item.color).lighten(.5).toHslString()
                                                    : colord(item.color).darken(.4).toHslString()
                                            }
                                        >
                                            {item.label}
                                        </Text>
                                    </Tag>;
                                })}
                            </Stack>
                        </Stack>
                    </Surface>
                </Stack >
            </Stack >
        </div>

    );
};

export default TagList;