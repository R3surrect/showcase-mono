import { useState } from "react";
import { createUnionGuard } from "@showcase-mono/backend/shared/guards";
import {
    TAG_TYPE_CONFIGS,
    tagTypeTypes,
    type TagType
} from "@showcase-mono/backend/routes/api/v1/templates/tags/tag.schema";
import type { TagListProps } from "./TagList.types";

const useTagList = (props: TagListProps) => {
    const { initialValue = 'default' } = props;
    const { selectedTags, setSelectedList, isEditable = false } = props;
    const [selectedType, setSelectedType] = useState<TagType | 'All'>(initialValue);

    const onTagClickHandler = (id: number) => {
        const isIdSelected = selectedTags?.includes(id);

        if (isIdSelected) setSelectedList?.(selectedTags.filter(item => item !== id));
        else setSelectedList?.([...selectedTags, id]);
    };

    const currentConfig = selectedType !== 'All'
        ? TAG_TYPE_CONFIGS.find(item => item.type === selectedType)
        : null;

    const isSelectTagType = createUnionGuard([...tagTypeTypes, 'All']);

    return {
        selectedType,
        isSelectTagType,
        setSelectedType,
        currentConfig,
        selectedTags,
        onTagClickHandler,
        isEditable
    }
}

export default useTagList;