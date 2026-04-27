import * as React from "react"
import { cn } from "@/lib/utils"

export const Container = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8",
      className
    )}
    {...props}
  />
))
Container.displayName = "Container"
