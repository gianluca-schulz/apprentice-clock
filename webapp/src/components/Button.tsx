import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

// Shared by the button and the link that looks like a button.
// The border is on both variants (transparent on primary), so they have the same size.
const base =
  "inline-block cursor-pointer rounded-full border-2 px-6 py-3 text-center font-bold " +
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "border-transparent bg-sun text-on-sun hover:brightness-95",
  secondary: "border-border bg-transparent text-text hover:border-accent",
};

function styles(variant: Variant, className: string) {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return <button type={type} className={styles(variant, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return <Link className={styles(variant, className)} {...props} />;
}
