import Button from "@/components/entities/Button/Button";
import EditorToolbar from "@/components/entities/Editor/components/EditorToolbar/EditorToolbar";
import EditorView from "@/components/entities/Editor/components/EditorView/EditorView";
import Input from "@/components/entities/Input/Input";
import Option from "@/components/entities/Select/components/Option/Option";
import Select from "@/components/entities/Select/Select";
import Stack from "@/components/entities/Stack/Stack";
import Text from "@/components/entities/Text/Text";
import { CircleFadingArrowUp, LucidePlusCircle } from "lucide-react";
import { Controller } from "react-hook-form";
import type useNotesPage from "../useNotesPage";
import { COLORS } from "@/global/styles/ts/variables";
import { colord } from "colord";

const toId = (raw: string) => (raw === '0' ? null : Number(raw));

type NoteFormProps = ReturnType<typeof useNotesPage>['form'] & { updatingId?: number };

const NoteForm = (
    {
        handleSubmit,
        onValid,
        onInvalid,
        register,
        control,
        setValue,
        tasks,
        isProjectsLoading,
        isTasksLoading,
        projectTasks,
        projects,
        editor,
        isSubmitting,
        isDirty,
        updatingId,
    }: NoteFormProps
) => {
    const isUpdating = updatingId !== undefined;

    return <form onSubmit={handleSubmit(onValid, onInvalid)}>
        <Stack
            direction='column'
            gap='md'
            justify="space-between"
            height="max"
        >
            <Text size={4} color='var(--neutral-850)'>{isUpdating ? "Update note" : "Create note"}</Text>
            <Stack
                direction='column'
                justify="space-between"
                height="max"
            >
                <Input labelText='Label' {...register('label')} />
                <Stack
                    direction='row'
                    width='max'
                    align='center'
                >
                    <Controller
                        name="projectId"
                        control={control}
                        render={({ field }) => (
                            <Select
                                name={field.name}
                                onBlur={field.onBlur}
                                ref={field.ref}
                                disabled={field.disabled}
                                value={String(field.value ?? 0)}
                                labelText="Project"
                                setValue={(raw) => {
                                    field.onChange(toId(raw));
                                    setValue('taskId', null, { shouldDirty: true, shouldValidate: true })
                                }}
                            >
                                <Option
                                    emoji={String.fromCodePoint(0x1F4E5)}
                                    id={0}
                                    label="None"
                                    key={0}
                                />
                                {
                                    !isProjectsLoading &&
                                    projects.map(item =>
                                        <Option
                                            emoji={item.emoji}
                                            label={item.label}
                                            id={item.id}
                                            key={item.id}
                                            color={item.color}
                                        />
                                    )
                                }
                            </Select>
                        )}
                    />
                    <Controller
                        name="taskId"
                        control={control}
                        render={({ field }) => (
                            <Select
                                name={field.name}
                                onBlur={field.onBlur}
                                ref={field.ref}
                                disabled={field.disabled}
                                value={String(field.value ?? 0)}
                                labelText="Task"
                                setValue={(raw) => {
                                    const id = toId(raw);
                                    field.onChange(id);
                                    setValue('projectId', tasks.find(task => task.id === id)?.projectId)
                                }}
                            >
                                <Option
                                    emoji={String.fromCodePoint(0x1F4E5)}
                                    id={0}
                                    key={0}
                                    label="None"
                                />
                                {
                                    !isTasksLoading &&
                                    projectTasks.map(item =>
                                        <Option
                                            emoji='✏️'
                                            label={item.label}
                                            id={item.id}
                                            key={item.id}
                                        />
                                    )
                                }
                            </Select>
                        )}
                    />
                </Stack>

                <EditorToolbar editor={editor} />
                <EditorView editor={editor} height="30rem" />

                <Button
                    variant="accent"
                    width="max"
                    type="submit"
                    disabled={isSubmitting || !isDirty}
                >
                    <Stack direction="row" align="center">
                        {
                            !isUpdating
                                ? <LucidePlusCircle color={colord(COLORS.neutral100).toHslString()} />
                                : <CircleFadingArrowUp color={colord(COLORS.neutral100).toHslString()} />
                        }
                        <Text size={5} color={colord(COLORS.neutral100).toHslString()}>
                            {isUpdating ? "Update" : "Create"}
                        </Text>
                    </Stack>
                </Button>
            </Stack>
        </Stack>
    </form>
}
export default NoteForm;