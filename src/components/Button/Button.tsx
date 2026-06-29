import { forwardRef, type ButtonHTMLAttributes } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis of the button. */
  variant?: ButtonVariant;
  /** Control height and padding. */
  size?: ButtonSize;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Primary interactive control. Renders a native <button>, so all standard
 * button attributes (type, disabled, onClick, aria-*) pass straight through.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, type, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={cx(
          "ds-button",
          `ds-button--${size}`,
          variant !== "primary" && `ds-button--${variant}`,
          className,
        )}
        {...rest}
      />
    );
  },
);

Button.displayName = "Button";
