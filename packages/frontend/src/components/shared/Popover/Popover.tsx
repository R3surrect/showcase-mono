import stylesObj from './Popover.module.css';
import {
    FloatingPortal,
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate,
    useInteractions,
    useClick,
    useDismiss,
    useClientPoint,
} from '@floating-ui/react';
import type { PopoverProps } from './Popover.types';

const Popover = ({
    triggerElement,
    children,
    placement = 'bottom',
    isOpen,
    setIsOpen,
    anchorPoint
}: PopoverProps) => {
    const { refs, floatingStyles, context } = useFloating({
        open: isOpen,
        onOpenChange: setIsOpen,
        placement: anchorPoint ? 'bottom-start' : placement,
        whileElementsMounted: autoUpdate,
        middleware: [
            offset(anchorPoint ? 2 : 16),
            flip(),
            shift(),
        ],
    });

    const click = useClick(context);
    const dismiss = useDismiss(context);
    const clientPoint = useClientPoint(context, {
        enabled: !!anchorPoint,
        x: anchorPoint?.x,
        y: anchorPoint?.y,
    })

    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        clientPoint
    ]);

    return (
        <>
            <div
                ref={refs.setReference}
                {...getReferenceProps()}
                style={{ display: 'inline-block' }}
            >
                {triggerElement}
            </div>
            {
                isOpen && (
                    <FloatingPortal>
                        <div
                            ref={refs.setFloating}
                            className={stylesObj.popoverWrapper}
                            {...getFloatingProps()}
                            onContextMenu={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                            }}
                            style={floatingStyles}
                        >
                            {children}
                        </div>
                    </FloatingPortal>
                )
            }
        </>
    );
};

export default Popover;
