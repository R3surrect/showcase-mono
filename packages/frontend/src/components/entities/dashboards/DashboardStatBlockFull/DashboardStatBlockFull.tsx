import { colord } from "colord";
import Heading from "@components/entities/Heading/Heading";
import Stack from "@components/entities/Stack/Stack";
import stylesObj from './DashboardStatBlockFull.module.css';
import Text from "@components/entities/Text/Text";
import Surface from "@components/entities/Surface/Surface";
import type { DashboardStatBlockFullProps, IconColor } from "@/components/entities/dashboards/DashboardStatBlockFull/DashboardStatBlockFull.types";
import { DEFAULT_HSL_COLOR } from "../../_shared/system.constants";

const DashboardStatBlockFull = ({
    icon: Icon,
    color,
    isAnimated = false,
    label,
    value,
    valueLabel,
    subtitle,
    variant = 'solid',
    alignment = 'start',
    justify = 'space-between',
    iconPosition = 'end',
    iconHasContainer = true,
    ...props
}: DashboardStatBlockFullProps) => {

    const style: IconColor = {
        '--icon-color': color || colord(DEFAULT_HSL_COLOR.color).toHslString(),
    }

    const iconProps = {
        width: 16,
        strokeWidth: 2.25,
        height: 16,
        stroke: color,
    }

    const renderIcon = iconHasContainer
        ? <div
            className={stylesObj.iconWrapper}
            data-outline={variant === 'outline'}
            style={style}
        >
            <Icon {...iconProps}/>
        </div>
        : <Icon {...iconProps}/>;

    return <Surface
        variant={variant}
        isAnimated={isAnimated}
        data-interactive
        {...props}
    >
        <Stack
            direction="column"
            gap="sm"
            align={alignment}
            justify={justify}
        >
            <Stack
                direction={iconPosition === 'start' ? 'row-reverse' : 'row'}
                align="center"
                justify={justify}
                gap="sm"
                width="max"
            >
                <Heading
                    level={3}
                    align={alignment}
                    variant="secondary"
                >
                    {label}
                </Heading>
                {renderIcon}
            </Stack>
            <Text
                as="span"
                weight="bolder"
                size={2}
            >
                {value} {valueLabel && <Text as="span" size={3}>{valueLabel}</Text>}
            </Text>
            {subtitle && <Text size={6}>{subtitle}</Text>}
        </Stack>
           </Surface>
}

export default DashboardStatBlockFull;