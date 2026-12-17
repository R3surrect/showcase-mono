import clsx from 'clsx';
import { colord } from 'colord';
import stylesObj from './Button.module.css'
import type { ButtonProps, ButtonVars } from '@/components/entities/Button/Button.types';

const Button = ({
  type = 'button',
  variant = 'accent',
  ref,
  isSubmitting,
  disabled,
  children,
  width = 'fit',
  radius = 'sm',
  size = 'lg',
  isHoverAnimated = true,
  ...props
}: ButtonProps) => {
  const { color, ...rest } = props;

  const styles: ButtonVars = {
    ...(color && { '--button-color': colord(color).toHslString() })
  };

  return <button
    ref={ref}
    style={styles}
    className={clsx(stylesObj.button, stylesObj[variant], { [stylesObj.isSubmitting]: isSubmitting })}
    disabled={disabled || isSubmitting}
    type={type}
    data-width={width}
    data-radius={radius}
    data-size={size}
    data-hover-animated={isHoverAnimated}
    {...rest}
  >{children}</button>
}

export default Button;
