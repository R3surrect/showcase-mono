import { z } from "zod";
import { isValidEditorDoc } from "../../../../shared/validations/isValidEditorDoc.js";

export const noteSchema = z.object({
    id: z.number().int().positive(),
    label: z
        .string()
        .trim()
        .max(32, 'Note label is too large')
        .optional(),

    content: z.record(z.string(), z.unknown()).refine(isValidEditorDoc, 'Invalid document'),
    ownerId: z.number().int().positive(),
    projectId: z.number().int().positive().optional(),
    taskId: z.number().int().positive().optional(),

    createdAt: z.date().or(z.iso.datetime()),
    updatedAt: z.date().or(z.iso.datetime()),
    isPinned: z.boolean(),
    pinnedAt: z.date().or(z.iso.datetime()).nullable(),
    isArchived: z.boolean(),
})