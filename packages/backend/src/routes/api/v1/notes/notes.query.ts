import sql from "../../../../db.js";
import type {
    NoteBaseOutput,
    NoteCreateOutput,
    NoteDbCreateInput,
    NoteDbDeleteInput,
    NoteDbUpdateInput,
    NoteProjectTaskPreviewOutput,
    NoteUpdateOutput
} from "./notes.types.js";

export type QueryNotesByUserId = (userId: number) => Promise<NoteProjectTaskPreviewOutput[]>;
export const findNotesByUserId: QueryNotesByUserId = (userId) =>
    sql<NoteProjectTaskPreviewOutput[]>`
        SELECT
            notes.*,
            CASE
                WHEN projects.id IS NULL THEN NULL
                ELSE json_build_object(
                    'label', projects.label,
                    'color', projects.color,
                    'emoji', projects.emoji
                )
            END AS project,
            CASE
                WHEN tasks.id IS NULL THEN NULL
                ELSE json_build_object(
                    'label', tasks.label,
                    'isArchived', tasks.is_archived
                )
            END AS task
        FROM notes
        LEFT JOIN projects
            ON notes.project_id = projects.id
            AND projects.owner_id = ${userId}
        LEFT JOIN tasks
            ON notes.task_id = tasks.id
            AND tasks.owner_id = ${userId}
        WHERE notes.owner_id = ${userId}
        ORDER BY notes.created_at ASC;
    `;

export type QueryNotesByProjectId = (userId: number, projectId: number) => Promise<NoteBaseOutput[]>
export const findNotesByProjectId: QueryNotesByProjectId = (userId, projectId) =>
    sql<NoteBaseOutput[]>`
        SELECT *
        FROM notes
        WHERE notes.owner_id = ${userId} and project_id = ${projectId}
    `;

export type QueryNotesByTaskId = (userId: number, taskId: number) => Promise<NoteBaseOutput[]>
export const findNotesByTaskId: QueryNotesByTaskId = (userId, taskId) =>
    sql`
        SELECT *
        FROM notes
        WHERE owner_id = ${userId} and task_id = ${taskId}
    `;

export type InsertNoteMutation = (data: NoteDbCreateInput) => Promise<NoteCreateOutput[]>;
export const createNote: InsertNoteMutation = ({ label, content, projectId, taskId, ownerId }) =>
    sql<NoteCreateOutput[]>`
        INSERT INTO notes(label, content, project_id, task_id, owner_id)
        values (${label ?? null}, ${sql.json(content)}, ${projectId ?? null}, ${taskId ?? null}, ${ownerId})
        RETURNING *
    `;

export type DeleteNoteMutation = (data: NoteDbDeleteInput) => Promise<NoteBaseOutput[]>;
export const deleteNote: DeleteNoteMutation = ({ id, ownerId }) =>
    sql<NoteBaseOutput[]>` 
        DELETE FROM notes
        WHERE id = ${id} and owner_id=${ownerId}
        RETURNING *;
    `;

export type UpdateNote = (data: NoteDbUpdateInput) => Promise<NoteUpdateOutput | null>;
export const updateNote: UpdateNote = async ({ id, ownerId, ...data }) => {
    const rawPayload = {
        ...data,
        ...(data.isPinned !== undefined && {
            pinnedAt: data.isPinned ? new Date() : null
        })
    };

    const dbPayload = Object.fromEntries(Object.entries(rawPayload).filter((_, value) => value !== undefined));
    if (Object.keys(dbPayload).length === 0) return null;

    const [rows] = await sql<NoteUpdateOutput[]>`
        UPDATE notes
        SET ${sql(dbPayload)}
        WHERE id = ${id} AND owner_id = ${ownerId}
        RETURNING *
    `;

    return rows ?? null;
}