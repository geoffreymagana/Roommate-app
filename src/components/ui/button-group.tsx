"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonGroupVariants = cva("flex items-center", {
  variants: {
    variant: {
      default:
        "[&>[data-button-group-button]:not(:first-child):not(:last-child)]:rounded-none [&>[data-button-group-button]:first-child:not(:last-child)]:rounded-r-none [&>[data-button-group-button]:last-child:not(:first-child)]:rounded-l-none",
      ghost:
        "[&>[data-button-group-button]]:-mr-px [&>[data-button-group-button]]:border-transparent [&>[data-button-group-button]]:shadow-none",
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
  defaultVariants: {
    variant: "default",
    orientation: "horizontal",
  },
})

const ButtonGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof buttonGroupVariants> & {
      asChild?: boolean
    }
>(({ className, asChild, variant, orientation, ...props }, ref) => {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      ref={ref}
      data-button-group=""
      className={cn(buttonGroupVariants({ variant, orientation, className }))}
      {...props}
    />
  )
})
ButtonGroup.displayName = "ButtonGroup"

const ButtonGroupButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
  }
>(({ className, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-button-group-button=""
      className={cn("z-[1]", className)}
      {...props}
    />
  )
})
ButtonGroupButton.displayName = "ButtonGroupButton"

export { ButtonGroup, ButtonGroupButton, buttonGroupVariants }
