import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/actions/button"

// Button Group
interface ButtonGroupProps extends React.ComponentProps<"div"> {
    orientation?: "horizontal" | "vertical"
}

export function ButtonGroup({
    orientation = "horizontal",
    className,
    children,
    ...props
}: ButtonGroupProps) {
    return (
        <div
            className={cn(
                "flex",
                orientation === "vertical" ? "flex-col" : "flex-row",
                "[&>button]:rounded-none [&>button]:first:rounded-l-md [&>button]:last:rounded-r-md",
                orientation === "vertical" && "[&>button]:first:rounded-t-md [&>button]:first:rounded-bl-none [&>button]:last:rounded-b-md [&>button]:last:rounded-tr-none",
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}

// Compact Button
export function CompactButton({
    className,
    ...props
}: React.ComponentProps<typeof Button>) {
    return (
        <Button
            className={cn("h-8 px-2 text-xs", className)}
            {...props}
        />
    )
}

// Fancy Button
export function FancyButton({
    className,
    ...props
}: React.ComponentProps<typeof Button>) {
    return (
        <Button
            className={cn(
                "relative overflow-hidden bg-linear-to-br from-primary to-accent hover:opacity-90 transition-opacity",
                "after:absolute after:inset-0 after:bg-white/10 after:opacity-0 hover:after:opacity-100 after:transition-opacity",
                className
            )}
            {...props}
        />
    )
}

// Link Button
export function LinkButton({
    className,
    ...props
}: React.ComponentProps<typeof Button>) {
    return (
        <Button
            variant="link"
            className={cn("p-0 h-auto font-normal hover:no-underline text-primary hover:text-primary/80", className)}
            {...props}
        />
    )
}
