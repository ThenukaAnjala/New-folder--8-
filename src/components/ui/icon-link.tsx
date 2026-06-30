import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type IconLinkProps = ComponentProps<"a"> & {
  readonly icon: ReactNode;
  readonly label: string;
};

export function IconLink({ className, icon, label, ...props }: IconLinkProps) {
  return (
    <a className={cn("icon-link", className)} {...props}>
      {icon}
      <span>{label}</span>
    </a>
  );
}
