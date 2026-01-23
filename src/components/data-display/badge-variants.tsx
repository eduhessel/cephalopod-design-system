import * as React from "react"
import { Badge } from "@/components/data-display/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps extends React.ComponentProps<typeof Badge> {
    status?: "success" | "warning" | "error" | "info" | "default"
}

export function StatusBadge({
    status = "default",
    className,
    children,
    ...props
}: StatusBadgeProps) {
    const statusClasses = {
        default: "bg-muted text-muted-foreground hover:bg-muted/80",
        success: "bg-success text-success-foreground hover:bg-success/80",
        warning: "bg-warning text-warning-foreground hover:bg-warning/80",
        error: "bg-destructive text-destructive-foreground hover:bg-destructive/80",
        info: "bg-info text-info-foreground hover:bg-info/80",
    }

    return (
        <Badge
            className={cn(statusClasses[status], "gap-1.5", className)}
            {...props}
        >
            <span className={cn(
                "size-1.5 rounded-full",
                status === "default" && "bg-muted-foreground",
                status === "success" && "bg-success-foreground",
                status === "warning" && "bg-warning-foreground",
                status === "error" && "bg-destructive-foreground",
                status === "info" && "bg-info-foreground"
            )} />
            {children}
        </Badge>
    )
}

export function Tag({
    className,
    ...props
}: React.ComponentProps<typeof Badge>) {
    return (
        <Badge
            variant="outline"
            className={cn("rounded-md px-2 py-0.5 font-normal", className)}
            {...props}
        />
    )
}
