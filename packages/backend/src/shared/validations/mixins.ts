import z from "zod";
import { tagSchema } from "../../routes/api/v1/templates/tags/tag.schema.js";
import { projectSchema } from "../../routes/api/v1/projects/projects.schema.js";
import { taskSchema } from "../../routes/api/v1/tasks/tasks.schema.js";

// *-- Pick/Omit Objects
export const baseEntityFields = {
    id: true,
    createdAt: true,
    updatedAt: true,
} as const;

export const pinnableEntityFields = {
    isPinned: true,
    pinnedAt: true,
} as const;

export const archivableEntityFields = {
    isArchived: true,
} as const;

// *-- Zod mixins
export const hasTagsReferenceMixin = {
    tagIds: z.array(z.number().positive()).nullish().transform((val) => val ?? []),
};

export const hasFullTagsDataMixin = {
    tags: z.array(tagSchema),
};

export const hasFullProjectDataMixin = {
    project: z.array(projectSchema),
};

export const hasPreviewProjectDataMixin = {
    project: projectSchema.pick({
        label: true,
        color: true,
        emoji: true,
    }).nullable(),
};

export const hasPreviewTaskDataMixin = {
    task: taskSchema.pick({
        label: true,
        isArchived: true,
    }).nullable(),
};