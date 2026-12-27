import clsx from 'clsx';
import { colord } from "@lib/colord"
import type { SurfaceProps, SurfaceVars } from '@/components/entities/Surface/Surface.types';
import stylesObj from './Surface.module.css';
import { motion } from 'motion/react';
import { AXIS_SIZE_TYPES, DEFAULT_HSL_COLOR } from '../_shared/system.constants';

const AXIS_SIZE_SET = new Set<string>(AXIS_SIZE_TYPES);

const Surface = ({
    variant      = 'solid',
    cornerRadius = 'md',
    color        = 'var(--lite-white)',
    ref,
    children,
    isAnimated = false,
    height     = 'fit',
    maxHeight  = 'none',
    width      = 'max',
    maxWidth   = 'none',
    overflow   = 'auto',
    padding    = 'md',
    position   = 'static',
    ...props
}: SurfaceProps) => {
    const isHeightCustomValue = !AXIS_SIZE_SET.has(height);
    const isWidthCustomValue = !AXIS_SIZE_SET.has(width);
    const style: SurfaceVars = {
        '--surface-color'   : color || colord(DEFAULT_HSL_COLOR.color).toHslString(),
        '--surface-overflow': overflow,
        '--surface-position': position,
        ...(isHeightCustomValue && { '--surface-height': height }),
        '--surface-max-height': maxHeight,
        ...(isWidthCustomValue  && { '--surface-width' : width }),
        '--surface-max-width': maxWidth,
    };
    
    return (
        <motion.div
            className={clsx(stylesObj.surface, stylesObj[variant])}
            ref={ref}
            data-animated={isAnimated}
            data-radius={cornerRadius}
            data-height={height}
            data-width={width}
            data-padding={padding}
            style={style}
            {...props}
        >
            {children}
        </motion.div >
    )
}

export default Surface;
