"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogPortal,
  DialogOverlay,
  DialogFooter
} from "./dialog"
import { cn } from "@/lib/utils"

const Drawer = Dialog
const DrawerTrigger = DialogTrigger
const DrawerClose = DialogClose
const DrawerTitle = DialogTitle
const DrawerDescription = DialogDescription
const DrawerHeader = DialogHeader
const DrawerFooter = DialogFooter

const DrawerPortal = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPortal>) => (
  <DialogPortal className={cn(className)} {...props} />
)
DrawerPortal.displayName = DialogPortal.displayName

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DialogOverlay>,
  React.ComponentPropsWithoutRef<typeof DialogOverlay>
>(({ className, ...props }, ref) => (
  <DialogOverlay
    ref={ref}
    className={cn("fixed inset-0 z-50 bg-black/80", className)}
    {...props}
  />
))
DrawerOverlay.displayName = DialogOverlay.displayName

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogContent>,
  React.ComponentPropsWithoutRef<typeof DialogContent>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DrawerOverlay />
    <DialogContent
      ref={ref}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-lg border bg-background p-6 pt-4 shadow-lg data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom sm:rounded-t-lg",
        className
      )}
      {...props}
    >
      <div className="mx-auto mb-4 h-2 w-20 rounded-full bg-muted" />
      {children}
    </DialogContent>
  </DialogPortal>
))
DrawerContent.displayName = "DrawerContent"

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
