import { colord } from "colord";
import type { ToolbarItemProps } from "./PopoverToolbar.types";
import Button from "../../Button/Button";
import Stack from "../../Stack/Stack";
import Text from "../../Text/Text";
import { COLORS } from "@/global/styles/ts/variables";

const PopoverToolbarItem = ({
    icon: Icon,
    label,
    color = COLORS.neutral500,
    isSolid = false,
    onClick,
}: ToolbarItemProps) => {
    const foregroundColor = colord(isSolid ? COLORS.neutral0 : color).toHslString();

    return (
        <Button
            size='sm'
            variant={isSolid ? 'accent' : 'outline'}
            color={color}
            width='max'
            onClick={onClick}
        >
            <Stack
                direction='row'
                align='center'
                justify='start'
                width='max'
            >
                <Icon size={20} color={foregroundColor} />
                <Text size={6} color={foregroundColor}>{label}</Text>
            </Stack>
        </Button>
    );
};

export default PopoverToolbarItem;