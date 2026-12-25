import { AnimatePresence, motion } from "motion/react";
import { colord } from "@lib/colord";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import {
    LucideArchive,
    LucideArchiveRestore,
    LucideCalendarX,
    LucideInbox,
    LucidePlusCircle,
    LucideTrash,
    LucideXCircle
} from "lucide-react";
import SegmentedPicker from "@/components/entities/SegmentedPicker/SegmentedPicker";
import { ContentHeader } from "@/components/entities/ContentHeader/ContentHeader";
import Calendar from "@/components/entities/Calendar/Calendar";
import TaskCard from "@/components/entities/TaskCard/TaskCard";
import Banner from "@/components/entities/Banner/Banner";
import Button from "@/components/entities/Button/Button";
import Stack from "@/components/entities/Stack/Stack";
import Modal from "@/components/shared/Modal/Modal";
import Grid from "@/components/entities/Grid/Grid";
import Text from "@/components/entities/Text/Text";
import Tag from "@/components/entities/Tag/Tag";
import Surface from "@/components/entities/Surface/Surface";
import TaskCreateForm from "./create";
import useSchedulerPage from "./useSchedulerPage";
import { hintId, STAT_VIEW_OPTIONS } from "./Scheduler.constants";
import type { TaskCardProps } from "@/components/entities/TaskCard/TaskCard.types";
import Select from "@/components/entities/Select/Select";
import { createUnionGuard } from "@showcase-mono/backend/shared/guards";
import Option from "@/components/entities/Select/components/Option/Option";
import { COLORS } from "@/global/styles/ts/variables";

const isStatView = createUnionGuard(STAT_VIEW_OPTIONS.map(f => f.value));

export const Component = () => {
    const {
        dismiss,
        isDismissed,
        selectedDate,
        setSelectedDate,
        modalActive,
        setModalActive,
        tasks,
        isTasksLoading,
        updateTask,
        deleteTask,
        view,
        setView,
        filteredTasks,
        calendarData,
        onTaskTagDelete,
        stats,
        statView,
        setStatView,
    } = useSchedulerPage();

    const renderToolbar = (taskId: number) => {
        const task = tasks.find(task => task.id === taskId);

        return <>
            <Button
                variant="transparent"
                size="none"
                onClick={() => updateTask({ id: taskId, isArchived: !task?.isArchived })}
            >
                {
                    task?.isArchived
                        ? <LucideArchiveRestore
                            fill="white"
                            stroke="var(--warm-orange-400)"
                            size={18}
                        />
                        : <LucideArchive
                            fill="var(--warm-orange-400)"
                            stroke="white"
                            size={18}
                        />
                }
            </Button>
            <Button
                variant="transparent"
                size="none"
                onClick={() => deleteTask({ id: taskId })}
            >
                <LucideXCircle color="var(--warm-red-400)" size={18} />
            </Button>
        </>
    }

    const currentId = STAT_VIEW_OPTIONS.find(f => f.value === statView)?.id ?? 2;

    const renderTask = ({ task }: { task: TaskCardProps }) =>
        <motion.div
            key={task.id}
            layout
            initial={{
                opacity: 0,
                transition: {
                    type: 'tween',
                    duration: 0.40,
                }
            }}
            animate={{ opacity: 1 }}
            exit={{
                opacity: 0,
                transition: {
                    type: 'tween',
                    duration: 0.1,
                }
            }}
        >
            <TaskCard
                onTagDelete={onTaskTagDelete}
                toolbar={renderToolbar(task.id)}
                {...task}
            />
        </motion.div>

    return (
        <>
            <Stack gap="md">
                <ContentHeader
                    title={selectedDate ? `Tasks on ${dayjs(selectedDate).locale('en').format('DD MMMM YYYY')}` : 'Scheduler'}
                    subElement={<Text color="var(--warm-green-500)">All tasks</Text>}
                >
                    {/* //TODO: separate to reusable component */}
                    {/* CREATE */}
                    <Button size="sm" onClick={() => setModalActive(true)}>
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucidePlusCircle />
                            Create Task
                        </Stack>
                    </Button>

                    {/* ALL */}
                    <Button
                        size="sm"
                        variant={view === 'all' ? "accent" : "outline"}
                        onClick={() => {
                            setView('all');
                            setSelectedDate(undefined)
                        }}
                    >
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucideCalendarX />
                            All tasks
                        </Stack>
                    </Button>

                    {/* ARCHIVE */}
                    <Button
                        size="sm"
                        variant={view === 'archived' ? "accent" : "outline"}
                        onClick={() => {
                            setSelectedDate(undefined);
                            setView((prev) => view === 'archived' ? prev : 'archived');
                        }}
                    >
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucideArchive />
                            Archive
                        </Stack>
                    </Button>

                    {/* INBOX */}
                    <Button
                        size="sm"
                        variant={view === 'inbox' ? "accent" : "outline"}
                        onClick={() => {
                            setSelectedDate(undefined);
                            setView((prev) => view === 'inbox' ? prev : 'inbox');
                        }}
                    >
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucideInbox />
                            Inbox
                        </Stack>
                    </Button>

                    {/* DELETED */}
                    <Button
                        size="sm"
                        variant={view === 'deleted' ? "accent" : "outline"}
                        onClick={() => {
                            setSelectedDate(undefined);
                            setView((prev) => view === 'deleted' ? prev : 'deleted');
                        }}
                    >
                        <Stack
                            align="center"
                            direction="row"
                            gap="md"
                        >
                            <LucideTrash />
                            Deleted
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
                            Quick access to the Scheduler:
                        </Text>
                        <Text
                            color='var(--warm-green-500)'
                            size={6}
                            weight='bold'
                        >
                            Clicking on the date on the right or the tags at the top will immediately filter your task feed.
                        </Text>
                    </Banner>
                }
                <Stack
                    direction="row"
                    gap="sm"
                    align="center"
                >
                    <Select
                        name="state"
                        value={String(currentId)}
                        width="fit"
                        setValue={(raw) => {
                            const found = STAT_VIEW_OPTIONS.find(f => String(f.id) === raw)?.value;
                            setStatView(isStatView(found) ? found : 'month');
                        }}
                    >
                        {
                            STAT_VIEW_OPTIONS.map(field =>
                                <Option id={field.id} key={field.id} label={field.label} />
                            )
                        }
                    </Select>
                    <SegmentedPicker overflow="visible" wrap={true}>
                        {
                            stats.map((tag) => {
                                const foregroundColor = colord(COLORS.monochrome200).toHslString();

                                const Icon = tag.icon;
                                return (
                                    <Tag
                                        key={tag.id}
                                        color={colord(tag.color).toHsl()}
                                        type={'default'}
                                        hasStroke={false}
                                        onClick={() => { }}

                                        layout="position"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <Icon
                                            size={16}
                                            strokeWidth={3}
                                            color={foregroundColor}
                                        />
                                        <Text
                                            weight="bold"
                                            color={foregroundColor}
                                        >
                                            {tag.label}
                                        </Text>
                                    </Tag>
                                );
                            })}
                    </SegmentedPicker>
                </Stack>
                <Grid templateColumns="3fr 1fr">
                    <Stack gap="sm" direction="column">
                        <AnimatePresence>
                            {
                                isTasksLoading
                                    ? '...loading'
                                    : filteredTasks.length == 0
                                        ? <Text
                                            size={5}
                                            color="var(--neutral-850)"
                                            weight="bold"
                                        >
                                            No tasks at selected date
                                        </Text>
                                        : filteredTasks.map(task => (renderTask({ task })))
                            }
                        </AnimatePresence>
                    </Stack>
                    <Calendar
                        data={calendarData}
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => {
                            setSelectedDate(date);
                            setView('date');
                        }}
                    />
                </Grid>
            </Stack>
            <Modal isOpen={modalActive} onClose={() => setModalActive(false)}>
                <Surface height='fit' width='50vw'>
                    <TaskCreateForm /*selectedDate={selectedDate}*/ />
                </Surface>
            </Modal>
        </>
    )
}
