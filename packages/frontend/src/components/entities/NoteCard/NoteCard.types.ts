import type { AnchorPoint } from "@/components/shared/Popover/Popover.types";
import type { NoteProjectTaskPreviewOutput } from "@showcase-mono/backend/routes/api/v1/notes/notes.types";

export type NoteCardData = Pick<NoteProjectTaskPreviewOutput, 'label' | 'content' | 'project' | 'task'>;

export interface NoteCardProps extends NoteCardData {
    hasSurface?: boolean;
    toolbar?: React.ReactNode;
    onRightClick?: (point: AnchorPoint) => void;
    forceHover?: boolean;
}