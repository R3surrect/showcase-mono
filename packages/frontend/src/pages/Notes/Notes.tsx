import { Controller } from 'react-hook-form';
import {
    LucideArchive,
    LucideArchiveArrowUp,
    LucideCheckCircle2,
    LucidePencil,
    LucidePlusCircle,
    LucideTrash
} from 'lucide-react';
import { ContentHeader } from '@/components/entities/ContentHeader/ContentHeader';
import Stack from '@/components/entities/Stack/Stack';
import Button from '@/components/entities/Button/Button';
import Banner from '@/components/entities/Banner/Banner';
import Text from '@/components/entities/Text/Text';
import Grid from '@/components/entities/Grid/Grid';
import NoteCard from '@/components/entities/NoteCard/NoteCard';
import Modal from '@/components/shared/Modal/Modal';
import Surface from '@/components/entities/Surface/Surface';
import Input from '@/components/entities/Input/Input';
import Select from '@/components/entities/Select/Select';
import Option from '@/components/entities/Select/components/Option/Option';

import EditorToolbar from '@/components/entities/Editor/components/EditorToolbar/EditorToolbar';
import EditorView from '@/components/entities/Editor/components/EditorView/EditorView';
import { useNotesPage } from './useNotesPage';
import { hintId } from './Notes.constants';
import Toolbar from '@/components/entities/Toolbar/Toolbar';
import { COLORS } from '@global/styles/ts/variables';
import PopoverToolbarItem from '@/components/entities/Toolbar/components/PopoverToolbarItem';

const toId = (raw: string) => (raw === '0' ? undefined : Number(raw));

export const Component = () => {
    const {
        dismiss,
        isDismissed,
        isNotesLoading,
        notes,
        isModalOpen,
        setIsModalOpen,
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
        isDirty
    } = useNotesPage();

    return (
        <>
            <Stack gap="md">
                <ContentHeader title='Notes'>
                    <Button
                        size="sm"
                        variant={"outline"}
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucidePlusCircle />
                            Create
                        </Stack>
                    </Button>
                </ContentHeader>
                {
                    !isDismissed &&
                    <Banner
                        isClosable
                        variant="hint"
                        onClose={() => dismiss(hintId)}
                        color='var(--warm-green-500)'
                    >
                        <Text
                            color='var(--warm-green-500)'
                            weight='bolder'
                            size={6}
                        >
                            Quick access to the Notes:
                        </Text>
                        <Text
                            color='var(--warm-green-500)'
                            size={6}
                            weight='bold'
                        >
                            Click on a note card to open the full view and editor. Use projects and tasks to organize your notes.
                        </Text>
                    </Banner>
                }
                <Grid columns={5} autoRows='1fr'>
                    {
                        !isNotesLoading && notes.map(
                            data => <NoteCard
                                key={data.id}
                                content={data.content}
                                label={data.label}
                                project={data.project}
                                task={data.task}
                                toolbar={
                                    <Toolbar toolbarAnchor='rt' popoverAnchor='bottom'>
                                        <Surface cornerRadius='xs'>
                                            <Stack>
                                                <PopoverToolbarItem icon={data.isArchived ? LucideArchiveArrowUp : LucideArchive} label={data.isArchived ? 'Unarchive' : 'Archive'} />
                                                <PopoverToolbarItem icon={LucidePencil} label='Edit' />
                                                <PopoverToolbarItem icon={LucideTrash} label='Delete' color={COLORS.warmRed400} isSolid />
                                            </Stack>
                                        </Surface>
                                    </Toolbar>
                                }
                            />
                        )
                    }
                </Grid>
            </Stack >
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Surface width='50vw'>
                    <form onSubmit={handleSubmit(onValid, onInvalid)}>
                        <Stack direction='column' gap='md'>
                            <Text size={4} color='var(--neutral-850)'>Create note</Text>
                            <Stack direction='column'>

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
                                                    setValue('taskId', undefined, { shouldDirty: true, shouldValidate: true })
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
                                <EditorView editor={editor} />

                                <Button
                                    variant="accent"
                                    width="max"
                                    type="submit"
                                    disabled={isSubmitting || !isDirty}
                                >
                                    <Stack direction="row" align="center">
                                        <LucideCheckCircle2 />
                                        Create
                                    </Stack>
                                </Button>
                            </Stack>
                        </Stack>
                    </form>
                </Surface>
            </Modal>
        </>
    );
};
