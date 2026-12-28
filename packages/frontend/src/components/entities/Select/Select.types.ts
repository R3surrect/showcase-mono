import type { ComponentPropsWithRef } from "react";
import type { StackWidth } from "../Stack/Stack.types";

export interface SelectProps extends ComponentPropsWithRef<'select'> {
    id?: string;
    value: string;
    setValue: (value: string) => void;
    children: React.ReactNode;
    name?: string;
    labelText?: string;
    ref?: React.Ref<HTMLSelectElement>;
    width?: StackWidth;
}