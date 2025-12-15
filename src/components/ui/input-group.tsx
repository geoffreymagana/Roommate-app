
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { VariantProps, cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputGroupVariants = cva(
  "relative flex w-full items-center overflow-hidden rounded-md border border-input text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
  {
    variants: {
      size: {
        sm: "h-9",
        default: "h-10",
        lg: "h-11",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const InputGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof inputGroupVariants>
>(({ className, size, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-input-group=""
      className={cn(inputGroupVariants({ size, className }))}
      {...props}
    />
  )
})
InputGroup.displayName = "InputGroup"

const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      data-input-group-input=""
      className={cn(
        "z-[2] size-full bg-transparent px-3 py-2 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
})
InputGroupInput.displayName = "InputGroupInput"


const InputGroupTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      data-input-group-textarea=""
      className={cn(
        "z-[2] h-auto w-full resize-none bg-transparent px-3 py-2 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
})
InputGroupTextarea.displayName = "InputGroupTextarea"

const InputGroupAddon = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    align?: "start" | "end" | "inline-start" | "inline-end" | "block-start" | "block-end"
  }
>(({ className, align = "start", ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-input-group-addon=""
      className={cn(
        "z-[1] flex items-center bg-background",
        align === "start" && "-mr-px border-r",
        align === "end" && "-ml-px border-l",
        align === "inline-start" && "absolute left-0 top-0 h-full",
        align === "inline-end" && "absolute right-0 top-0 h-full",
        align === "block-start" && "absolute left-0 top-0 w-full",
        align === "block-end" && "absolute bottom-0 left-0 w-full p-1",
        className
      )}
      {...props}
    />
  )
})
InputGroupAddon.displayName = "InputGroupAddon"

const InputGroupButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    size?: "icon-xs" | "icon-sm" | "icon-default" | "icon-lg"
  }
>(({ className, asChild, size, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-input-group-button=""
      className={cn(
        "z-[2] inline-flex items-center justify-center outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        "bg-accent text-accent-foreground hover:bg-muted",
        "dark:bg-accent dark:text-accent-foreground dark:hover:bg-muted",
        size === "icon-xs" && "size-7 p-1 text-xs",
        size === "icon-sm" && "size-8 p-1.5",
        size === "icon-default" && "size-9 p-2",
        size === "icon-lg" && "size-10 p-2.5",
        className
      )}
      {...props}
    />
  )
})
InputGroupButton.displayName = "InputGroupButton"

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
  inputGroupVariants,
}

    