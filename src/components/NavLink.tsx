"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";

interface NavLinkProps extends React.ComponentProps<typeof Link> {
    activeClassName?: string;
    end?: boolean;
    to: string;
}

export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ to, end, className, activeClassName, ...props }, ref) => {
    const pathname = usePathname();
    const isActive = end
      ? pathname === to
      : pathname.startsWith(to);

    return (
      <Link
        ref={ref}
        href={to}
        className={cn(className as string, isActive && activeClassName)}
        {...props}
      />
    );
  }
);
NavLink.displayName = "NavLink";