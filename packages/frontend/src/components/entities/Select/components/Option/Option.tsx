import { isValidElement, type CSSProperties } from "react";
import type { OptionType } from "./Option.types";
import EmojiPreview from "../../../Emoji/EmojiPreview/EmojiPreview";
import Stack from "../../../Stack/Stack";
import Text from "@/components/entities/Text/Text";
import stylesObj from './Option.module.css';
import { getBackgroundColor, getForegroundColor } from "@lib/colord";

interface OptionStyles extends CSSProperties {
    '--option-color'?: string;
}

const Option = (props: OptionType) => {
    if (props.variant === 'custom')
        return <option value={props.id}>
            {props.children}
        </option>

    const emojiRender = props.emoji
        ? isValidElement(props.emoji)
            ? props.emoji
            : <EmojiPreview emoji={props.emoji} />
        : null;

    const styles: OptionStyles = {
        '--option-color': getBackgroundColor(props.color).toHslString(),
    };

    return <option
        value={props.id}
        className={stylesObj.option}
        style={styles}
    >
        <Stack
            direction="row"
            align="center"
            gap="md"
            width="max"
        >
            {props.emoji && emojiRender}
            <Text color={getForegroundColor(props.color).toHslString()}>{props.label}</Text>
        </Stack>
    </option>
};

export default Option;