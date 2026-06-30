import type { ComponentProps } from "react";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<"a"> & { readonly variant?: "primary" | "secondary" };

export function ButtonLink({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const styles = variant === "primary" ? "button-primary" : "button-secondary";
  return (
    <a className={cn(`button ${styles}`, className)} {...props}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
    </a>
  );
}
