export const hintId = 'scheduler-page-hint';
export const views = ['all', 'date', 'archived', 'inbox', 'deleted'] as const;

export const STAT_VIEW_OPTIONS = [
    { id: 1, value: 'day', label: 'Day' },
    { id: 2, value: 'month', label: 'Month' },
    { id: 3, value: 'year', label: 'Year' },
] as const;