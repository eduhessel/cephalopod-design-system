import * as React from "react"
import { cn } from "@/lib/utils"

export function Hint({
    className,
    children,
    variant = "default",
    ...props
}: React.ComponentProps<"p"> & { variant?: "default" | "error" | "success" }) {
    return (
        <p
            className={cn(
                "text-xs mt-1.5",
                variant === "default" && "text-muted-foreground",
                variant === "error" && "text-destructive",
                variant === "success" && "text-success",
                className
            )}
            {...props}
        >
            {children}
        </p>
    )
}
