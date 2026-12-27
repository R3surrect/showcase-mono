import { useState } from 'react';
import {
    LucideArchive,
    LucideArchiveArrowUp,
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

import useNotesPage from './useNotesPage';
import { hintId } from './Notes.constants';
import Toolbar from '@/components/entities/Toolbar/Toolbar';
import { COLORS } from '@global/styles/ts/variables';
import PopoverToolbarItem from '@/components/entities/Toolbar/components/PopoverToolbarItem';
import NoteForm from './create';
import type { NoteBaseOutput } from '@showcase-mono/backend/routes/api/v1/notes/notes.types';
import type { AnchorPoint } from '@/components/shared/Popover/Popover.types';

export const Component = () => {
    const {
        dismiss,
        isDismissed,
        isNotesLoading,
        notes,
        isModalOpen,
        setIsModalOpen,
        updateNote,
        deleteNote,
        reset,
        form,
        editor,
        setUpdatingId,
    } = useNotesPage();

    const setUpdateFields = (data: NoteBaseOutput) => {
        reset({ ...data }, { keepDefaultValues: true });
        editor?.commands.setContent(data.content);
        setUpdatingId(data.id);
    }

    const [menu, setMenu] = useState<{ id: number, point?: AnchorPoint } | null>(null);

    return (
        <>
            <Stack gap="md">
                <ContentHeader title='Notes'>
                    <Button
                        size="sm"
                        variant={"outline"}
                        onClick={() => {
                            editor?.commands.setContent('');
                            reset();
                            setUpdatingId(undefined);
                            setIsModalOpen(true);
                        }}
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
                    !isDismissed && <Banner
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
                                task={data.task}
                                label={data.label}
                                content={data.content}
                                project={data.project}
                                onRightClick={point => setMenu({ id: data.id, point })}
                                forceHover={menu?.id === data.id}
                                toolbar={
                                    <Toolbar
                                        toolbarAnchor='rt'
                                        popoverAnchor='bottom'
                                        isOpen={menu?.id === data.id}
                                        setIsOpen={open => setMenu(open ? { id: data.id } : null)}
                                        anchorPoint={menu?.id === data.id ? menu.point : undefined}
                                    >
                                        <Surface cornerRadius='xs' variant='glass'>
                                            <Stack>
                                                <PopoverToolbarItem
                                                    icon={data.isArchived ? LucideArchiveArrowUp : LucideArchive}
                                                    label={data.isArchived ? 'Unarchive' : 'Archive'}
                                                    isSolid={data.isArchived}
                                                    onClick={() =>
                                                        updateNote({ id: data.id, isArchived: !data.isArchived })
                                                    }
                                                />
                                                <PopoverToolbarItem
                                                    icon={LucidePencil}
                                                    label='Edit'
                                                    onClick={() => {
                                                        setUpdateFields(data);
                                                        setIsModalOpen(true);
                                                    }}
                                                />
                                                <PopoverToolbarItem
                                                    icon={LucideTrash}
                                                    label='Delete'
                                                    color={COLORS.warmRed400}
                                                    isSolid
                                                    onClick={() => deleteNote({ id: data.id })}
                                                />
                                            </Stack>
                                        </Surface>
                                    </Toolbar>
                                }
                            />
                        )
                    }
                </Grid>
            </Stack>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Surface width='55vw' height='fit' maxHeight='90vh'>
                    <NoteForm {...form} />
                </Surface>
            </Modal>
        </>
    );
};
