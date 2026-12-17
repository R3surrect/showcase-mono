import type { Meta, StoryObj } from '@storybook/react-vite';
import Text from './Text';
import { AS_TYPES } from './Text.constants';
import { SIZE_TYPES, WEIGHTS_TYPES } from '../_shared/system.constants';

const meta: Meta<typeof Text> = {
    title: 'UI/Text',
    component: Text,

    argTypes: {
        as: { control: { type: 'select' }, options: [...AS_TYPES] },
        size: { control: { type: 'select' }, options: [...SIZE_TYPES] },
        weight: { control: { type: 'select' }, options: [...WEIGHTS_TYPES] },
    }
}

export const DefaultState: StoryObj<typeof Text> = {
    args: {
        size: 1,
        weight: 'regular',
        color: 'var(--monochrome-900)',
        as: 'p',
        children: 'text'
    }
}

export default meta;