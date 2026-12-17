import type { Anchors, ColorSet } from "./system.types";

export const BASE_SIZE_TYPES  = ['none', 'xs', 'sm', 'md', 'lg'] as const;
export const DIRECTION_TYPES  = ['row', 'column', 'row-reverse', 'column-reverse'] as const;
export const BASE_ALIGN_TYPES = ['start', 'center', 'end'] as const;
export const WEIGHTS_TYPES    = ["thin", "regular", "bold", "bolder"] as const;
export const OPACITY_TYPES    = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] as const;
export const AXIS_SIZE_TYPES  = ['fit', 'max'] as const;
export const SIZE_TYPES       = [1, 2, 3, 4, 5, 6, 7] as const;
export const OVERFLOW_TYPES   = ['auto', 'hidden', 'visible', 'scroll'] as const;
export const POSITION_TYPES   = ['static', 'relative', 'absolute', 'fixed', 'sticky'] as const;

export const ANCHOR_TYPES = [
  'lt', 'ct', 'rt',
  'lc', 'cc', 'rc',
  'lb', 'cb', 'rb',
] as const;

export const ANCHOR_STYLES: Record<Anchors, React.CSSProperties> = {
  lt: { top: '0.75rem', left: '0.75rem' },
  ct: { top: '0.75rem', left: '50%', transform: 'translateX(-50%)' },
  rt: { top: '0.75rem', right: '0.75rem' },
  lc: { top: '50%', left: '0.75rem', transform: 'translateY(-50%)' },
  cc: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  rc: { top: '50%', right: '0.75rem', transform: 'translateY(-50%)' },
  lb: { bottom: '0.75rem', left: '0.75rem' },
  cb: { bottom: '0.75rem', left: '50%', transform: 'translateX(-50%)' },
  rb: { bottom: '0.75rem', right: '0.75rem' },
};

export const BOX_ALIGN_TYPES  = [...BASE_ALIGN_TYPES, 'stretch'] as const;
export const JUSTIFY_TYPES    = [...BASE_ALIGN_TYPES, 'space-around', 'space-between', 'space-evenly'] as const;
export const TEXT_ALIGN_TYPES = [...BASE_ALIGN_TYPES, 'justify'] as const;

export const DEFAULT_HSL_COLOR: ColorSet = { id: 'clr-d3f', color: { h: 207, s: 10, l: 42 } } as const;