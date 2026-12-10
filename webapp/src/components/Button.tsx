import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "danger";
type Size = "md" | "sm";

// Shared by the button and the link that looks like a button.
// The border is on both variants (transparent on primary), so they have the same size.
const base =
  "inline-block cursor-pointer rounded-full border-2 text-center font-bold " +
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "border-transparent bg-sun text-on-sun hover:brightness-95",
  secondary: "border-border bg-transparent text-text hover:border-accent",
  // For actions that cannot be undone, like deleting.
  danger: "border-error bg-transparent text-error hover:brightness-90",
};

// "sm" is for tight places like the navbar.
const sizes: Record<Size, string> = {
  md: "px-6 py-3",
  sm: "px-4 py-1.5 text-sm",
};

function styles(variant: Variant, size: Size, className: string) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={styles(variant, size, className)} {...props} />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) {
  return <Link className={styles(variant, size, className)} {...props} />;
}
