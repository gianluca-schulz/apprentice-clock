import Link from "next/link";
import type { ComponentProps } from "react";
import { Button as UiButton } from "@/components/ui/button";

type Variant = "primary" | "secondary" | "danger";
type Size = "md" | "sm";

// The buttons of the app. They use the names of the first design (primary, secondary, danger)
// and turn them into the variants of the shadcn button (components/ui/button.tsx):
// primary is the yellow main action, secondary has an outline, danger is for things that cannot be undone.
const variants = { primary: "sun", secondary: "outline", danger: "destructive" } as const;
const sizes = { md: "default", sm: "sm" } as const;

type ButtonProps = Omit<ComponentProps<typeof UiButton>, "variant" | "size"> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return <UiButton type={type} variant={variants[variant]} size={sizes[size]} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

// A link that looks like a button. The shadcn button draws the look, the Next.js link does the navigation:
// "render" tells the button to be a link, and nativeButton={false} says it is not a <button> element.
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <UiButton
      variant={variants[variant]}
      size={sizes[size]}
      className={className}
      nativeButton={false}
      render={<Link {...props} />}
    >
      {children}
    </UiButton>
  );
}
