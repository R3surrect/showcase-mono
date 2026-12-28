import type { StackProps, StackVars } from '@/components/entities/Stack/Stack.types';
import stylesObj from './Stack.module.css';
import { STACK_WIDTH_TYPES } from './Stack.constants';
import { createUnionGuard } from '@showcase-mono/backend/shared/guards';
import { BASE_SIZE_TYPES } from '../_shared/system.constants';

const isInStackWidth = createUnionGuard(STACK_WIDTH_TYPES);
const isInGapSize = createUnionGuard(BASE_SIZE_TYPES)

const Stack = ({
    gap       = 'md',
    align     = 'stretch',
    direction = 'column',
    wrap      = false,
    justify   = 'start',
    children,
    ref,
    height   = 'fit',
    width    = 'auto',
    overflow = 'visible',
    position = 'static',
    ...props
}: StackProps) => {
    const isStackWidth = isInStackWidth(width);

    const style: StackVars = {
        '--stack-gap'      : isInGapSize(gap) ? `var(--indent-${gap})`: gap,
        '--stack-align'    : align,
        '--stack-direction': direction,
        '--stack-justify'  : justify,
        '--stack-overflow' : overflow,
        'position'         : position,
        ...(!isStackWidth && { '--stack-width': width })
    };

    const componentProps = {
        style        : style,
        ref          : ref,
        className    : stylesObj.stack,
        'data-wrap'  : wrap,
        'data-height': height,
        ...(width && isStackWidth && { 'data-width': width }),
        ...props
    }

    return <div {...componentProps}>
        {children}
    </div>

}

export default Stack;
