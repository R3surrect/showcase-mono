import { DEFAULT_HSL_COLOR } from "@/components/entities/_shared/system.constants";
import { colord, extend, type HslColor } from "colord";
import a11yPlugin from "colord/plugins/a11y";

extend([a11yPlugin]);

const BG_LIGHTNESS = 70;
const FG_LIGHTNESS = 30;

export const getBackgroundColor = (color?: HslColor) => colord({ ...(color ?? DEFAULT_HSL_COLOR.color), l: BG_LIGHTNESS });
export const getForegroundColor = (color?: HslColor) => colord({ ...(color ?? DEFAULT_HSL_COLOR.color), l: FG_LIGHTNESS });

export { colord };