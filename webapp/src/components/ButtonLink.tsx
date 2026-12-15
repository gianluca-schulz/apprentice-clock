import Link from "next/link";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { Button, buttonVariants } from "@/components/ui/button";

type ButtonLinkProps = ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

// A link that looks like a button. The shadcn button draws the look, the Next.js link does the navigation:
// "render" tells the button to be a link, and nativeButton={false} says it is not a <button> element.
// Without a variant it is the yellow main action ("sun").
export function ButtonLink({ variant = "sun", size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      nativeButton={false}
      render={<Link {...props} />}
    >
      {children}
    </Button>
  );
}
