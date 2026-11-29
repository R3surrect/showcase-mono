import type { DivUiComponent } from "../_shared/system.types";
import type { TOAST_STATUSES, TOAST_TYPES } from "./Toast.constants";

export type ToastStatuses = typeof TOAST_STATUSES[number];
export type ToastTypes = typeof TOAST_TYPES[number];

export interface ToastVars extends React.CSSProperties { '--toast-status-color': string }

interface BaseToastData extends Omit<DivUiComponent, 'id'> {
    id: string;
    label: string;
    text?: string;
    status: ToastStatuses;

    onClose?: VoidFunction;
    onClick?: VoidFunction;
}

// #region DialogTypes
export interface DialogBaseData {
    confirmLabel: string;
    denyLabel: string;
}

export interface OnlyConfirmDialogToastData {
    type: 'dialog';
    onConfirm: VoidFunction;
    onDeny?: VoidFunction;
}

export interface OnlyDenyDialogToastData {
    type: 'dialog';
    onConfirm?: VoidFunction;
    onDeny: VoidFunction;
}

export interface BothActionsDialogToastData {
    type: 'dialog';
    onConfirm: VoidFunction;
    onDeny: VoidFunction;
}

export interface NonDialogToastData {
    type: Exclude<ToastTypes, 'dialog'>;
    confirmLabel?: never;
    denyLabel?: never;
    onConfirm?: never;
    onDeny?: never;
}

export type DialogActions = DialogBaseData & (OnlyConfirmDialogToastData | OnlyDenyDialogToastData | BothActionsDialogToastData);
// #endregion

export type ToastData = BaseToastData & (NonDialogToastData | DialogActions);
export type ToastCreateData = Omit<BaseToastData, 'id'> & (NonDialogToastData | DialogActions);

export interface ToastStore {
    toastList: ToastData[];
    pushToast: (data: ToastCreateData) => void;
    deleteToast: (item: ToastData) => void;
    clearToasts: VoidFunction;
}