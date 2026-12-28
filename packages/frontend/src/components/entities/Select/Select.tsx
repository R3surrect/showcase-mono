import { useId } from 'react';
import { LucideChevronRight } from 'lucide-react';
import Stack from '@components/entities/Stack/Stack';
import stylesObj from './Select.module.css';
import Text from '@components/entities/Text/Text';
import type { SelectProps } from './Select.types';

const Select = ({
    id,
    value,
    name,
    setValue,
    labelText,
    width = 'max',
    children
}: SelectProps) => {
    const genId = useId();
    const controlId = id || genId;

    return (
        <Stack gap='sm' justify='space-between' width={width}>
            {labelText && (
                <Text
                    as='label'
                    htmlFor={controlId}
                    size={6}
                    color='var(--monochrome-800)'
                    weight='bolder'
                >
                    {labelText}
                </Text>
            )}
            <select
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={stylesObj.select}
                id={controlId}
                name={name}
            >
                <button>
                    <Stack direction='row' align='center' justify='space-between'>
                        <selectedcontent></selectedcontent>
                        <LucideChevronRight strokeWidth={2} color='var(--neutral-550)' />
                    </Stack>
                </button>
                {children}
            </select>
        </Stack >
    );
};

export default Select;
