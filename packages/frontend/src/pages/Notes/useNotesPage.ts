import useToast from "@/components/entities/Toast/useToast";
import {
    useCreateNoteQuery,
    useDeleteNoteQuery,
    useGetNotesQuery,
    useUpdateNotesQuery
} from "@/queries/notes/note.query";
import { useGetProjectsQuery } from "@/queries/projects/projects.query";
import { useGetTasksQuery } from "@/queries/tasks/task.query";
import { useHintStore } from "@/store/useHintStore";
import { zodResolver } from "@hookform/resolvers/zod";
import type {
    NoteCreateInput,
    NoteCreateInputDirty
} from "@showcase-mono/backend/routes/api/v1/notes/notes.types";
import { noteCreateInputValidation } from "@showcase-mono/backend/routes/api/v1/notes/validations/note.create";
import type { TaskBaseOutput } from "@showcase-mono/backend/routes/api/v1/tasks/tasks.types";
import { baseExtensions } from "@showcase-mono/backend/shared/editor/editor.extensions";
import { useEditor } from "@tiptap/react";
import { useState } from "react";
import { useController, useForm, useWatch, type SubmitErrorHandler } from "react-hook-form";
import { hintId } from "./Notes.constants";

const useNotesPage = () => {
    const isDismissed = useHintStore(store => store.data[hintId]);
    const dismiss = useHintStore(store => store.dismissHint);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data: notes = [], isLoading: isNotesLoading } = useGetNotesQuery();
    const { data: projects = [], isLoading: isProjectsLoading } = useGetProjectsQuery();
    const { data: tasks = [], isLoading: isTasksLoading } = useGetTasksQuery();

    const { mutate: updateNote } = useUpdateNotesQuery();
    const { mutate: deleteNote } = useDeleteNoteQuery();
    const { mutate: createNote } = useCreateNoteQuery();

    const {
        register,
        control,
        handleSubmit,
        setValue,
        reset,
        formState: { isSubmitting, isDirty }
    } = useForm({
        resolver: zodResolver(noteCreateInputValidation),
        mode: 'onChange',
    })

    const { field } = useController({ name: 'content', control });
    const [updatingId, setUpdatingId] = useState<undefined | number>();

    const editor = useEditor({
        immediatelyRender: true,
        content: "",
        extensions: baseExtensions,
        editorProps: {
            attributes: { style: 'outline: none;' },
        },
        onUpdate: ({ editor }) => field.onChange(editor.getJSON())
    });

    const selectedProjectId = useWatch({ control, name: 'projectId' });
    const projectTasks: TaskBaseOutput[] = [];

    if (selectedProjectId) {
        for (const task of tasks) {
            if (task.projectId !== 0) {
                if (Number(task.projectId) === Number(selectedProjectId)) projectTasks.push(task);
            }
        }
    }

    const { pushToast, clearToasts } = useToast();

    const onValid = (data: NoteCreateInput) => {
        clearToasts();

        const isUpdating = updatingId !== undefined;
        if (isUpdating)
            updateNote({ id: updatingId, ...data });
        else
            createNote(data);

        pushToast({
            text: `Note ${data.label} ${isUpdating ? 'updated' : 'created'}`,
            type: 'popup',
            label: `Note ${isUpdating ? 'updated' : 'created'}`,
            status: 'success'
        });
    }

    const onInvalid: SubmitErrorHandler<NoteCreateInputDirty> = (errors) => {
        clearToasts();
        Object.entries(errors).forEach(([fieldName, error]) => {
            if (error?.message) {
                pushToast({
                    text: `${fieldName}: ${error.message}`,
                    type: 'popup',
                    label: 'Validation error',
                    status: 'error'
                });
            }
        });
    }

    return {
        dismiss,
        isDismissed,
        isNotesLoading,
        notes,
        reset,
        isModalOpen,
        setIsModalOpen,
        updateNote,
        deleteNote,
        editor,
        setUpdatingId,

        form: {
            updatingId, handleSubmit, onValid, onInvalid, register, control, setValue,
            tasks, projects, projectTasks, isProjectsLoading, isTasksLoading,
            editor, isSubmitting, isDirty,
        },
    }
}

export default useNotesPage;